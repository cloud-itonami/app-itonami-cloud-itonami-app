import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import test from "node:test";
import { PACK_CAPABILITY, PACK_SERVICE, YATAVERSE_ORIGIN, parseCarV1Single, type Broker } from "@itonami/series-app/osdk-host";
import { createCloudItonamiAppOnDevice, CLOUD_ITONAMI_APP_ONTOLOGY_RID } from "./on-device.mts";
import { $Actions, $Objects } from "./sdk/dist/index.js";

const sha256Hex = (b: Uint8Array) => createHash("sha256").update(b).digest("hex");

/** yataverse.com's Drive pack route behind a broker that records every consent. */
function fakeYataverse() {
  const packs = new Map<string, Uint8Array>();
  const wire: Uint8Array[] = [];
  const consents: string[] = [];
  const broker: Broker = {
    async invoke(selector, { input, init }) {
      assert.deepEqual([selector.capability, selector.service], [PACK_CAPABILITY, PACK_SERVICE]);
      consents.push(selector.operation);
      const url = new URL(input);
      assert.equal(url.origin, YATAVERSE_ORIGIN);
      const id = /^\/awai-drive\/v1\/packs\/([a-f0-9]{64})$/.exec(url.pathname)![1]!;
      if (init.method === "PUT") {
        const body = init.body as Uint8Array;
        wire.push(body);
        assert.equal(sha256Hex(body), id);
        parseCarV1Single(body);
        packs.set(id, body);
        return new Response(JSON.stringify({ sha256: id, bytes: body.length }));
      }
      const bytes = packs.get(id);
      return bytes ? new Response(new Uint8Array(bytes) as BodyInit) : new Response("{}", { status: 404 });
    },
  };
  return { broker, wire, consents };
}

const policy = {
  objectToCreateOrModifyParameter: "policy-private-4", approvalPolicyId: "policy-private-4",
  organization: "org-private-12", capability: "deploy", eligibleRoles: ["owner", "reviewer"], minimum: 2,
  requiresUserVerification: true, separationOfDuties: true, rejectionMode: "veto",
};

test("Cloud Itonami App's generated SDK runs against the on-device host and its state pins as one encrypted pack", async () => {
  const keyBytes = randomBytes(32);
  const y = fakeYataverse();
  const device = await createCloudItonamiAppOnDevice({ keyBytes, storeId: "cloud-itonami-app-test", broker: y.broker });
  assert.equal(device.host.model.rid, CLOUD_ITONAMI_APP_ONTOLOGY_RID);

  // put-approval-policy is add-or-modify: the first call creates, the second modifies.
  await device.client($Actions.putApprovalPolicy).applyAction(policy, { $returnEdits: true });
  await device.client($Actions.putApprovalPolicy).applyAction({ ...policy, eligibleRoles: ["owner"], minimum: 1 }, { $returnEdits: true });
  const stored = await device.client($Objects.ApprovalPolicy).fetchOne(policy.approvalPolicyId);
  assert.deepEqual([stored.eligibleRoles, stored.minimum, stored.organization], [["owner"], 1, policy.organization]);

  const invalid = await device.client($Actions.putApprovalPolicy).applyAction({ ...policy, rejectionMode: "majority" }, { $validateOnly: true });
  assert.equal(invalid.result, "INVALID", "the ontology's closed value list is enforced on the device");
  assert.equal(device.host.getNetworkAttemptCount(), 0);

  const pinned = await device.pin();
  assert.deepEqual(y.consents, ["upload", "download"]);
  const sent = Buffer.concat(y.wire).toString("latin1");
  for (const secret of ["policy-private-4", "org-private-12", "ApprovalPolicy", "eligibleRoles", "cloud-itonami-app-test", "itonami-cloud-itonami-app"]) {
    assert.ok(!sent.includes(secret), `plaintext "${secret}" in the pack`);
  }

  const other = await createCloudItonamiAppOnDevice({ keyBytes, storeId: "cloud-itonami-app-test", broker: y.broker });
  await other.restore(pinned.packId);
  assert.deepEqual([...(await other.client($Objects.ApprovalPolicy).fetchOne(policy.approvalPolicyId)).eligibleRoles ?? []], ["owner"]);
});
