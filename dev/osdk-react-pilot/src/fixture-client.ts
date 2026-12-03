import { createClient } from "@osdk/client";
import { createReviewItem } from "./ontology/ontology/actions/createReviewItem";
import { ItonamiReviewItem } from "./ontology/ontology/objects/ItonamiReviewItem";

const origin = "https://itonami-fixtures.invalid";
const ontologyRid = "ri.ontology.itonami-preview.synthetic";
const api = `/api/v2/ontologies/${ontologyRid}`;
const action = createReviewItem.unsanitizedApiName;

export const reviewTarget = {
  appId: "soudan",
  screenId: "soudan/intake",
  actorKind: "human",
  criterion: "crest-wcag-aa",
} as const;

export const summaryLimit = 160;
export type ReviewDraft = Required<NonNullableProperties<createReviewItem.Params>>;
type NonNullableProperties<T> = { [Key in keyof T]: NonNullable<T[Key]> };

const fixtures = [
  { reviewId: "fixture-01", verdict: "pass", summary: "入力欄のラベルを確認" },
  { reviewId: "fixture-02", verdict: "review", summary: "狭い画面での表示を確認" },
];

const fields = {
  reviewId: "レビュー ID",
  appId: "アプリ",
  screenId: "対象画面",
  actorKind: "実行主体",
  criterion: "基準",
  verdict: "評価",
  summary: "レビュー概要",
  recordedAt: "記録日時",
} satisfies Record<keyof ReviewDraft, string>;
const fieldKeys = Object.keys(fields) as (keyof ReviewDraft)[];
const properties = Object.fromEntries(fieldKeys.map((key) => [
  key,
  { displayName: fields[key], dataType: { type: key === "recordedAt" ? "timestamp" : "string" } },
]));

const objectMetadata = {
  objectType: {
    apiName: ItonamiReviewItem.apiName,
    primaryKey: "reviewId",
    titleProperty: "summary",
    displayName: "画面レビュー",
    icon: { type: "blueprint", color: "#1e50a2", name: "cube" },
    properties,
  },
  linkTypes: [],
};
const actionMetadata = {
  apiName: action,
  displayName: "レビュー記録のシミュレーション",
  parameters: properties,
  operations: [{ type: "createObject", objectTypeApiName: ItonamiReviewItem.apiName }],
};

function isReviewDraft(value: unknown): value is ReviewDraft {
  if (!value || typeof value !== "object" || Object.keys(value).length !== fieldKeys.length) return false;
  const draft = value as Partial<ReviewDraft>;

  return fieldKeys.every((key) => typeof draft[key] === "string")
    && draft.appId === reviewTarget.appId
    && draft.screenId === reviewTarget.screenId
    && draft.actorKind === reviewTarget.actorKind
    && draft.criterion === reviewTarget.criterion
    && draft.verdict === "review"
    && (draft.reviewId?.startsWith("preview-") ?? false)
    && Number.isFinite(Date.parse(draft.recordedAt ?? ""))
    && Boolean(draft.summary?.trim())
    && (draft.summary?.length ?? 0) <= summaryLimit;
}

function result(valid: boolean) {
  return Response.json({
    validation: { result: valid ? "VALID" : "INVALID", parameters: {}, submissionCriteria: [] },
  });
}

export function createFixtureTransport(): typeof fetch {
  let validated: ReviewDraft | undefined;

  // The SDK uses this transport in place of fetch. Unrecognized requests
  // fail here, so this preview never reaches an ontology or a host bridge.
  return async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    if (url.origin !== origin) return new Response(null, { status: 404 });

    switch (`${request.method} ${url.pathname}`) {
      case `GET ${api}/objectTypes/${ItonamiReviewItem.apiName}/fullMetadata`:
        return Response.json(objectMetadata);
      case `GET ${api}/actionTypes/${action}`:
        return Response.json(actionMetadata);
      case `POST ${api}/objectSets/loadObjects`:
        return Response.json({
          data: fixtures.map((row) => ({
            ...reviewTarget,
            ...row,
            recordedAt: "2026-12-01T00:00:00Z",
            __apiName: ItonamiReviewItem.apiName,
            __primaryKey: row.reviewId,
            __title: row.summary,
          })),
          totalCount: fixtures.length,
        });
      case `POST ${api}/actions/${action}/apply`: {
        const { parameters, options } = await request.json();
        if (options?.mode === "VALIDATE_ONLY") {
          validated = isReviewDraft(parameters) ? parameters : undefined;
          return result(Boolean(validated));
        }
        const snapshot = validated;
        validated = undefined;
        return result(options?.mode === "VALIDATE_AND_EXECUTE"
          && Boolean(snapshot && isReviewDraft(parameters)
            && fieldKeys.every((key) => parameters[key] === snapshot[key])));
      }
      default:
        return new Response(null, { status: 404 });
    }
  };
}

// The SDK requires a provider, even for an in-memory transport.
export const fixtureClient = createClient(origin, ontologyRid, async () => "", undefined, createFixtureTransport());
