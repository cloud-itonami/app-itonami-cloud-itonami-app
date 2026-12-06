/**
 * Spec ⇔ implementation conformance for the itonami app.
 *
 * The OSDK ontology (../ontology.json, generated from ../ontology.mts) and the
 * semantic catalog (../semantic-view.mts) are the spec. The implementation is
 * what src/ actually serves and validates, read by extract.cljs. Each test
 * below compares one kind of claim in both directions, so neither side can
 * move without the other — or without an explicit, reviewed ledger entry.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { ITONAMI_APP_SCREENS, ITONAMI_APP_SEMANTIC_OPERATIONS, WORK_ITEM_TRANSITIONS } from "../semantic-view.mts";
import {
  ACTION_BINDINGS,
  AUTHORITY_BY_GATE,
  OBJECT_BINDINGS,
  SPEC_ONLY_ACTIONS,
  type FactId,
} from "./bindings.mts";
import { readImplementation, routeKey } from "./implementation.mts";
import { boundRouteKeys, expectedLedger, LEDGER_PATH, renderLedger } from "./ledger.mts";

interface IrParam {
  validation: {
    allowedValues?: { oneOf?: { oneOf?: { labelledValues: { value: { string: string } }[] } } };
    required: { type: string };
  };
}
interface IrAction {
  actionType: {
    metadata: { apiName: string; parameterOrdering: string[] };
    actionTypeLogic: { validation: { parameterValidations: Record<string, { defaultValidation: IrParam }> } };
  };
}
interface IrObject {
  objectType: { apiName: string; propertyTypes: Record<string, unknown> };
}

const ir = JSON.parse(await readFile(join(import.meta.dirname, "..", "ontology.json"), "utf8")) as {
  ontology: { actionTypes: Record<string, IrAction>; objectTypes: Record<string, IrObject> };
};
const actions = new Map(
  Object.values(ir.ontology.actionTypes).map((a) => [a.actionType.metadata.apiName, a.actionType] as const),
);
const objects = new Map(Object.values(ir.ontology.objectTypes).map((o) => [o.objectType.apiName, o.objectType] as const));
const impl = readImplementation();
const fact = <T,>(id: FactId) => {
  assert(id in impl.facts, `implementation fact ${id} was not extracted`);
  return impl.facts[id] as T;
};
const sorted = (xs: Iterable<string>) => [...xs].sort();

const paramsOf = (apiName: string) => {
  const action = actions.get(apiName)!;
  return Object.fromEntries(
    action.metadata.parameterOrdering.map((name) => {
      const v = action.actionTypeLogic.validation.parameterValidations[name].defaultValidation.validation;
      return [
        name,
        {
          required: v.required.type === "required",
          allowed: v.allowedValues?.oneOf?.oneOf?.labelledValues.map((l) => l.value.string),
        },
      ] as const;
    }),
  );
};

const targetObjectOf = (apiName: string) =>
  ITONAMI_APP_SEMANTIC_OPERATIONS.find((op) => op.actionApiName === apiName)?.targetObjectApiName;

test("every ontology action is bound to implementing routes or declared spec-only, never both", () => {
  for (const apiName of actions.keys()) {
    const bound = apiName in ACTION_BINDINGS;
    const specOnly = apiName in SPEC_ONLY_ACTIONS;
    assert(bound !== specOnly, `${apiName}: bound=${bound} specOnly=${specOnly}; exactly one is required`);
  }
  for (const apiName of [...Object.keys(ACTION_BINDINGS), ...Object.keys(SPEC_ONLY_ACTIONS)]) {
    assert(actions.has(apiName), `binding names ${apiName}, which the ontology does not define`);
  }
});

test("the semantic catalog and the bindings agree on each action's noun.verb and authority", () => {
  for (const op of ITONAMI_APP_SEMANTIC_OPERATIONS) {
    assert(actions.has(op.actionApiName), `${op.nounVerb} names unknown action ${op.actionApiName}`);
    const binding = ACTION_BINDINGS[op.actionApiName];
    if (!binding) {
      assert.equal(op.authority, "spec-only", `${op.nounVerb} has no routes, so its authority must be spec-only`);
      continue;
    }
    assert.equal(binding.nounVerb, op.nounVerb, `${op.actionApiName} noun.verb differs between catalog and binding`);
    assert.notEqual(op.authority, "spec-only", `${op.nounVerb} is bound to routes but says spec-only`);
  }
  for (const screen of ITONAMI_APP_SCREENS) {
    for (const nounVerb of screen.supportedOps) {
      assert(
        ITONAMI_APP_SEMANTIC_OPERATIONS.some((op) => op.nounVerb === nounVerb),
        `${screen.screenKey} offers ${nounVerb}, which the catalog does not define`,
      );
    }
  }
});

test("each bound route exists, carries its path parameters, and is served under the authority the spec states", () => {
  const byKey = new Map<string, typeof impl.routes>();
  for (const r of impl.routes) byKey.set(routeKey(r), [...(byKey.get(routeKey(r)) ?? []), r]);

  for (const [apiName, binding] of Object.entries(ACTION_BINDINGS)) {
    const op = ITONAMI_APP_SEMANTIC_OPERATIONS.find((o) => o.actionApiName === apiName)!;
    const params = paramsOf(apiName);
    for (const route of binding.routes) {
      const served = byKey.get(routeKey(route));
      assert(served, `${apiName}: ${routeKey(route)} is not served by server.cljk`);
      for (const r of served) {
        assert.equal(
          AUTHORITY_BY_GATE[r.gate],
          op.authority,
          `${apiName}: ${routeKey(route)} is served under :${r.gate} but the spec says ${op.authority}`,
        );
        for (const p of r.params) {
          const carried = binding.pathParams?.[p];
          assert(carried, `${apiName}: path parameter {${p}} of ${routeKey(route)} is not bound`);
          assert(carried in params, `${apiName}: {${p}} is bound to ${carried}, which is not an action parameter`);
        }
      }
    }
    if (op.authority === "human-passkey") {
      assert.deepEqual([...op.allowedActors], ["human"], `${apiName}: a passkey route admits humans only`);
      assert.equal(op.confirmMode, "card+reauth", `${apiName}: a passkey route needs card+reauth confirmation`);
    }
  }
});

test("route-ledger.json accounts for every other route, with its gate", async () => {
  const bound = boundRouteKeys();
  const served = new Set(impl.routes.map(routeKey));
  const ledger = expectedLedger(impl);
  for (const key of Object.keys(ledger.unmodeled)) assert(!bound.has(key));
  assert.deepEqual(
    sorted([...bound, ...Object.keys(ledger.unmodeled)]),
    sorted(served),
    "bound ∪ ledger must equal the served routes",
  );
  const current = await readFile(LEDGER_PATH, "utf8");
  assert.equal(current, renderLedger(ledger), "route-ledger.json is stale: run `pnpm run ledger:sync` and review the diff");
});

test("every bound object property names an EDN key the implementation uses", () => {
  for (const [objectApiName, binding] of Object.entries(OBJECT_BINDINGS)) {
    const object = objects.get(objectApiName);
    assert(object, `binding names object ${objectApiName}, which the ontology does not define`);
    assert.deepEqual(
      sorted(Object.keys(object.propertyTypes)),
      sorted(Object.keys(binding.edn)),
      `${objectApiName}: every ontology property needs exactly one EDN binding`,
    );
    const used = new Set(binding.keywordFacts.flatMap((id) => fact<string[]>(id)));
    for (const [property, edn] of Object.entries(binding.edn)) {
      assert(used.has(edn), `${objectApiName}.${property} → :${edn}, which no bound source file mentions`);
    }
  }
});

test("required parameters equal the fields the implementation's validator requires", () => {
  for (const [apiName, binding] of Object.entries(ACTION_BINDINGS)) {
    if (!binding.requiredFact) continue;
    const objectApiName = targetObjectOf(apiName)!;
    const edn = OBJECT_BINDINGS[objectApiName].edn;
    const params = paramsOf(apiName);
    const specRequired = Object.entries(params)
      .filter(([name, p]) => p.required && name in edn && !(name in (binding.alsoRequired ?? {})))
      .map(([name]) => edn[name]);
    assert.deepEqual(
      sorted(specRequired),
      sorted(fact<string[]>(binding.requiredFact)),
      `${apiName}: required parameters differ from ${binding.requiredFact}`,
    );
    for (const name of Object.keys(binding.alsoRequired ?? {})) {
      assert(params[name]?.required, `${apiName}: ${name} is listed in alsoRequired but the action does not require it`);
    }
  }
});

test("enumerations and the WorkItem lifecycle equal the implementation's tables", () => {
  for (const [apiName, binding] of Object.entries(ACTION_BINDINGS)) {
    const params = paramsOf(apiName);
    for (const [name, id] of Object.entries(binding.enumFacts ?? {})) {
      assert.deepEqual(sorted(params[name]?.allowed ?? []), sorted(fact<string[]>(id)), `${apiName}.${name} ≠ ${id}`);
    }
  }

  const implTransitions = fact<Record<string, string[]>>("work-item.transitions");
  assert.deepEqual(
    Object.fromEntries(Object.entries(WORK_ITEM_TRANSITIONS).map(([k, v]) => [k, sorted(v)])),
    Object.fromEntries(Object.entries(implTransitions).map(([k, v]) => [k, sorted(v)])),
    "WORK_ITEM_TRANSITIONS ≠ work-transitions",
  );
  assert.deepEqual(sorted(Object.keys(WORK_ITEM_TRANSITIONS)), sorted(fact<string[]>("work-item.statuses")));

  for (const [apiName, binding] of Object.entries(ACTION_BINDINGS)) {
    for (const [from, to] of binding.transitions ?? []) {
      assert(implTransitions[from]?.includes(to), `${apiName}: ${from}→${to} is not a legal transition`);
      const allowed = paramsOf(apiName).status?.allowed;
      if (allowed) assert(allowed.includes(to), `${apiName}: status cannot be set to ${to}`);
    }
  }
});

test("coverage report", () => {
  const ledger = expectedLedger(impl);
  const specOnly = Object.keys(SPEC_ONLY_ACTIONS);
  console.log(
    `# conformance: ${ledger.counts.modeled}/${ledger.counts.routes} routes modeled by ${Object.keys(ACTION_BINDINGS).length} OSDK actions; ` +
      `${specOnly.length} spec-only actions (${specOnly.join(", ")})`,
  );
});
