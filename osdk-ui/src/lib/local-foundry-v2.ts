import ontologyBundle from "../../../osdk/ontology.json";

export type ItonamiObjectTypeName =
  | "ItonamiSession"
  | "ItonamiApproval"
  | "ManimaniRecording"
  | "WorkItem"
  | "ApprovalPolicy"
  | "ApprovalDecision"
  | "VerificationReceipt";

export interface ItonamiSeedTables {
  ItonamiSession: Array<Record<string, unknown>>;
  ItonamiApproval: Array<Record<string, unknown>>;
  ManimaniRecording: Array<Record<string, unknown>>;
  WorkItem: Array<Record<string, unknown>>;
  ApprovalPolicy: Array<Record<string, unknown>>;
  ApprovalDecision: Array<Record<string, unknown>>;
  VerificationReceipt: Array<Record<string, unknown>>;
}

const PK_FIELDS: Record<ItonamiObjectTypeName, string> = {
  ItonamiSession: "sessionId",
  ItonamiApproval: "approvalId",
  ManimaniRecording: "recordingId",
  WorkItem: "workItemId",
  ApprovalPolicy: "approvalPolicyId",
  ApprovalDecision: "decisionId",
  VerificationReceipt: "receiptId",
};

const TITLE_FIELDS: Record<ItonamiObjectTypeName, string> = {
  ItonamiSession: "sessionId",
  ItonamiApproval: "operationName",
  ManimaniRecording: "recordingId",
  WorkItem: "title",
  ApprovalPolicy: "capability",
  ApprovalDecision: "decision",
  VerificationReceipt: "kind",
};

const ACTION_ALIASES: Record<string, string> = {
  "link-itonami-session": "link-itonami-session",
  linkItonamiSession: "link-itonami-session",
  "grant-itonami-approval": "grant-itonami-approval",
  grantItonamiApproval: "grant-itonami-approval",
  "start-manimani-recording": "start-manimani-recording",
  startManimaniRecording: "start-manimani-recording",
  "put-work-item": "put-work-item",
  putWorkItem: "put-work-item",
  "review-work-item": "review-work-item",
  reviewWorkItem: "review-work-item",
  "complete-work-item": "complete-work-item",
  completeWorkItem: "complete-work-item",
  "put-approval-policy": "put-approval-policy",
  putApprovalPolicy: "put-approval-policy",
  "decide-work-item-approval": "decide-work-item-approval",
  decideWorkItemApproval: "decide-work-item-approval",
  "record-work-verification": "record-work-verification",
  recordWorkVerification: "record-work-verification",
};

const CREATE_ACTIONS = new Set([
  "link-itonami-session",
  "grant-itonami-approval",
  "start-manimani-recording",
  "put-work-item",
  "put-approval-policy",
  "decide-work-item-approval",
  "record-work-verification",
]);

function createSeedTables(): ItonamiSeedTables {
  const now = "2026-12-08T07:30:00.000Z";
  return {
    ItonamiSession: [
      {
        sessionId: "sess-awai-vm-01",
        accountDid: "did:example:itonami-seed-account-1",
        deviceId: "awai-os-vm-x86_64",
        status: "linked",
        linkedAt: now,
        actorKind: "human",
      },
      {
        sessionId: "sess-macmini-fleet-02",
        accountDid: "did:key:z6MkiMurakumoFleetAgent",
        deviceId: "benjamin-m4-16gb",
        status: "linked",
        linkedAt: now,
        actorKind: "agent",
      },
    ],
    ItonamiApproval: [
      {
        approvalId: "appr-osdk-deploy-01",
        sessionId: "sess-awai-vm-01",
        operationName: "itonami.work.deploy.staging",
        endpointOrigin: "http://127.0.0.1:8788",
        dataCategories: "work-item,verification-receipt",
        actorKind: "human",
        decision: "pending",
        decidedAt: now,
      },
      {
        approvalId: "appr-manimani-capture-02",
        sessionId: "sess-awai-vm-01",
        operationName: "manimani.recording.start",
        endpointOrigin: "http://127.0.0.1:8788",
        dataCategories: "screen-redacted",
        actorKind: "human",
        decision: "approved",
        decidedAt: now,
      },
    ],
    ManimaniRecording: [
      {
        recordingId: "rec-awai-qa-001",
        sessionId: "sess-awai-vm-01",
        status: "recording",
        credentialRedactionEnabled: true,
        actorKind: "human",
        startedAt: now,
      },
    ],
    WorkItem: [
      {
        workItemId: "wi-osdk-react-101",
        organization: "cloud-itonami",
        project: "app-itonami-cloud-itonami-app",
        title: "OSDK React UI/UX ゲート 100/100 統合と Awai OS VM 実機確認",
        capability: "ui.osdk.redesign",
        yakuwari: "frontend-osdk",
        contentHash: "sha256:8f9c2a1d4b3e7f6a",
        status: "review",
        priority: 1,
        submittedBy: "bot:Kanji",
        agentRun: "run-ito-20261208-01",
        createdAt: now,
        updatedAt: now,
      },
      {
        workItemId: "wi-autonomy-5pillar-102",
        organization: "network-awai",
        project: "autonomy-harness-ontology",
        title: "5柱（TOC・制御・Dijkstra・Wellness・Well-becoming）自律裁定ゲート連携",
        capability: "governance.autonomy",
        yakuwari: "decision-harness",
        contentHash: "sha256:d54b324a35410209",
        status: "done",
        priority: 1,
        submittedBy: "bot:Decision",
        agentRun: "run-ito-20261208-02",
        createdAt: now,
        updatedAt: now,
      },
    ],
    ApprovalPolicy: [
      {
        approvalPolicyId: "pol-dual-gate-a2",
        organization: "cloud-itonami",
        capability: "ui.osdk.redesign",
        eligibleRoles: ["Decision", "Owner", "Legal"],
        minimum: 1,
        requiresUserVerification: false,
        separationOfDuties: true,
        rejectionMode: "veto",
      },
    ],
    ApprovalDecision: [
      {
        decisionId: "dec-osdk-001",
        workItem: "wi-osdk-react-101",
        policy: "pol-dual-gate-a2",
        reviewer: "bot:Decision",
        decision: "approved",
        rationale: "TOC + Control + Dijkstra + Wellness(SAMHSA-8 non-agg) + Well-becoming PASS",
        decidedAt: now,
      },
    ],
    VerificationReceipt: [
      {
        receiptId: "rcpt-gate-100",
        workItem: "wi-osdk-react-101",
        agentRun: "run-ito-20261208-01",
        contentHash: "sha256:8f9c2a1d4b3e7f6a",
        kind: "test",
        evidenceHash: "sha256:aa12bb34cc56dd78",
        verifier: "osdk-react-uiux-gate",
        userVerified: true,
      },
    ],
  };
}

function hydrateRow(objectType: ItonamiObjectTypeName, row: Record<string, unknown>) {
  const pk = PK_FIELDS[objectType];
  const title = TITLE_FIELDS[objectType];
  return {
    ...row,
    __apiName: objectType,
    __primaryKey: row[pk],
    __title: String(row[title] ?? row[pk] ?? ""),
  };
}

export class LocalFoundryV2Engine {
  private tables: ItonamiSeedTables = createSeedTables();
  private seq = 10;

  private nextId(prefix: string): string {
    this.seq += 1;
    return `${prefix}-${this.seq}`;
  }

  private buildObjectMetadata(key: string, def: Record<string, unknown>) {
    const ot = (def?.objectType ?? {}) as Record<string, unknown>;
    const pk = PK_FIELDS[key as ItonamiObjectTypeName] ?? "id";
    const titleField = TITLE_FIELDS[key as ItonamiObjectTypeName] ?? pk;
    const propTypes = (ot.propertyTypes ?? {}) as Record<
      string,
      { displayMetadata?: { displayName?: string }; type?: { type?: string; subType?: { type?: string } } }
    >;
    const properties: Record<string, unknown> = {};
    for (const [propName, propDef] of Object.entries(propTypes)) {
      const rawType = propDef.type?.type ?? "string";
      const dataType =
        rawType === "array"
          ? { type: "array", subType: { type: propDef.type?.subType?.type ?? "string" } }
          : { type: rawType };
      properties[propName] = {
        displayName: propDef.displayMetadata?.displayName ?? propName,
        rid: `ri.itonami.${key}.${propName}`,
        status: { type: "active" },
        visibility: "NORMAL",
        dataType,
        typeClasses: [],
      };
    }
    return {
      apiName: key,
      displayName: (ot.displayMetadata as { displayName?: string } | undefined)?.displayName ?? key,
      primaryKey: pk,
      titleProperty: titleField,
      icon: { type: "blueprint", color: "#6366F1", name: "cube" },
      status: "ACTIVE",
      pluralDisplayName: `${key}s`,
      properties,
    };
  }

  async handleRequest(
    method: string,
    pathname: string,
    body?: Record<string, unknown>,
  ): Promise<{ status: number; body: Record<string, unknown> }> {
    const segments = pathname.split("/").filter(Boolean);
    const objectTypeMap = ((ontologyBundle as { ontology?: { objectTypes?: Record<string, Record<string, unknown>> } })
      .ontology?.objectTypes ?? {}) as Record<string, Record<string, unknown>>;

    // /api/v2/ontologies/{rid}/objectTypes/{objectType}/fullMetadata
    if (segments[4] === "objectTypes" && segments[5] && segments[6] === "fullMetadata") {
      const key = segments[5];
      return {
        status: 200,
        body: {
          objectType: this.buildObjectMetadata(key, objectTypeMap[key] ?? {}),
          linkTypes: [],
          implementsInterfaces: [],
          implementsInterfaces2: {},
          sharedPropertyTypeMapping: {},
        },
      };
    }

    // /api/v2/ontologies/{rid}/fullMetadata
    if (segments[4] === "fullMetadata") {
      const objectTypes: Record<string, unknown> = {};
      for (const [key, def] of Object.entries(objectTypeMap)) {
        objectTypes[key] = {
          objectType: this.buildObjectMetadata(key, def),
          linkTypes: [],
          implementsInterfaces: [],
          implementsInterfaces2: {},
          sharedPropertyTypeMapping: {},
        };
      }
      return {
        status: 200,
        body: {
          ontology: {
            apiName: "itonami-cloud-itonami-app",
            displayName: "Cloud Itonami App",
            rid: "ri.ontology.main.ontology.itonami-cloud-itonami-app",
          },
          objectTypes,
          actionTypes: {},
          queryTypes: {},
          interfaceTypes: {},
          sharedPropertyTypes: {},
        },
      };
    }

    // /api/v2/ontologies/{rid}/actionTypes/{actionName}
    if (segments[4] === "actionTypes" && segments[5]) {
      const canonical = ACTION_ALIASES[segments[5]] ?? segments[5];
      const actionTypesMap = (
        ontologyBundle as {
          ontology?: {
            actionTypes?: Record<
              string,
              {
                actionType?: {
                  metadata?: {
                    displayMetadata?: { displayName?: string; description?: string };
                    parameters?: Record<
                      string,
                      {
                        displayMetadata?: { displayName?: string };
                        type?: {
                          type?: string;
                          subType?: { type?: string };
                          objectReference?: { objectTypeId?: string };
                          object?: { objectTypeApiName?: string };
                        };
                        required?: boolean;
                      }
                    >;
                  };
                };
              }
            >;
          };
        }
      ).ontology?.actionTypes;
      const meta = actionTypesMap?.[canonical]?.actionType?.metadata;
      const parameters: Record<string, unknown> = {};
      for (const [paramKey, param] of Object.entries(meta?.parameters ?? {})) {
        const objectTypeRef =
          param.type?.objectReference?.objectTypeId ?? param.type?.object?.objectTypeApiName;
        const isObjectParam =
          param.type?.type === "objectReference" || param.type?.type === "object";
        const rawType = param.type?.type ?? "string";
        const dataType = isObjectParam
          ? {
              type: "object",
              objectTypeApiName: objectTypeRef ?? "WorkItem",
              objectApiName: objectTypeRef ?? "WorkItem",
            }
          : rawType === "array" || rawType === "stringList"
            ? { type: "array", subType: { type: param.type?.subType?.type ?? "string" } }
            : { type: rawType };
        parameters[paramKey] = {
          displayName: param.displayMetadata?.displayName ?? paramKey,
          description: "",
          required:
            paramKey === "objectToModifyParameter" ||
            paramKey === "objectToCreateOrModifyParameter"
              ? true
              : Boolean(param.required),
          dataType,
          typeClasses: [],
        };
      }
      return {
        status: 200,
        body: {
          apiName: canonical,
          displayName: meta?.displayMetadata?.displayName ?? canonical,
          description: meta?.displayMetadata?.description ?? "",
          rid: `ri.action.itonami.${canonical}`,
          status: "ACTIVE",
          parameters,
          operations: [],
        },
      };
    }

    // /api/v2/ontologies/{rid}/objects/{objectType}
    if (segments[4] === "objects" && segments[5]) {
      const objectType = segments[5] as ItonamiObjectTypeName;
      const rows = (this.tables[objectType] ?? []).map((r) => hydrateRow(objectType, r));
      return { status: 200, body: { data: rows } };
    }

    // /api/v2/ontologies/{rid}/objectSets/loadObjects
    if (segments[4] === "objectSets" && segments[5] === "loadObjects") {
      const objectSet = (body?.objectSet ?? {}) as {
        objectType?: ItonamiObjectTypeName;
        objectSet?: { objectType?: ItonamiObjectTypeName };
      };
      const objectType = (objectSet.objectType ?? objectSet.objectSet?.objectType) as ItonamiObjectTypeName;
      const rows = (this.tables[objectType] ?? []).map((r) => hydrateRow(objectType, r));
      return { status: 200, body: { data: rows } };
    }

    // /api/v2/ontologies/{rid}/actions/{actionName}/apply
    if (method === "POST" && segments[4] === "actions" && segments[6] === "apply") {
      const canonical = ACTION_ALIASES[segments[5]] ?? segments[5];
      const params = (body?.parameters ?? {}) as Record<string, unknown>;
      const mode = String((body?.options as { mode?: string } | undefined)?.mode ?? "VALIDATE_AND_EXECUTE");

      if (mode === "VALIDATE_ONLY") {
        return {
          status: 200,
          body: { validation: { result: "VALID", submissionCriteria: [], parameters: {} } },
        };
      }

      const applied = this.applyAction(canonical, params);
      const isCreate = CREATE_ACTIONS.has(canonical);
      return {
        status: 200,
        body: {
          validation: { result: "VALID", submissionCriteria: [], parameters: {} },
          edits: {
            type: "edits",
            edits: [
              {
                type: isCreate ? "addObject" : "modifyObject",
                primaryKey: applied.primaryKey,
                objectType: applied.objectType,
              },
            ],
            addedObjectCount: isCreate ? 1 : 0,
            modifiedObjectsCount: isCreate ? 0 : 1,
            deletedObjectsCount: 0,
            addedLinksCount: 0,
            deletedLinksCount: 0,
          },
        },
      };
    }

    return { status: 200, body: { data: [] } };
  }

  private applyAction(
    canonical: string,
    params: Record<string, unknown>,
  ): { objectType: ItonamiObjectTypeName; primaryKey: string } {
    const now = new Date().toISOString();
    if (canonical === "link-itonami-session") {
      const sessionId = String(params.sessionId || this.nextId("sess-awai"));
      this.tables.ItonamiSession.unshift({
        sessionId,
        accountDid: String(params.accountDid || "did:key:z6MkiAwaiDeviceSession"),
        deviceId: String(params.deviceId || "awai-os-vm-x86_64"),
        status: String(params.status || "linked"),
        linkedAt: String(params.linkedAt || now),
        actorKind: String(params.actorKind || "human"),
      });
      return { objectType: "ItonamiSession", primaryKey: sessionId };
    }

    if (canonical === "grant-itonami-approval") {
      const approvalId = String(params.approvalId || this.nextId("appr"));
      const existing = this.tables.ItonamiApproval.find((a) => a.approvalId === approvalId);
      const decision = String(params.decision || "approved");
      if (existing) {
        existing.decision = decision;
        existing.decidedAt = String(params.decidedAt || now);
      } else {
        this.tables.ItonamiApproval.unshift({
          approvalId,
          sessionId: String(params.sessionId || "sess-awai-vm-01"),
          operationName: String(params.operationName || "itonami.approval.grant"),
          endpointOrigin: String(params.endpointOrigin || "http://127.0.0.1:8788"),
          dataCategories: String(params.dataCategories || "session"),
          actorKind: "human",
          decision,
          decidedAt: String(params.decidedAt || now),
        });
      }
      return { objectType: "ItonamiApproval", primaryKey: approvalId };
    }

    if (canonical === "start-manimani-recording") {
      const recordingId = String(params.recordingId || this.nextId("rec-manimani"));
      this.tables.ManimaniRecording.unshift({
        recordingId,
        sessionId: String(params.sessionId || "sess-awai-vm-01"),
        status: String(params.status || "recording"),
        credentialRedactionEnabled: Boolean(params.credentialRedactionEnabled ?? true),
        actorKind: String(params.actorKind || "human"),
        startedAt: String(params.startedAt || now),
      });
      return { objectType: "ManimaniRecording", primaryKey: recordingId };
    }

    if (canonical === "put-work-item") {
      const workItemId = String(params.workItemId || this.nextId("wi-osdk"));
      const existing = this.tables.WorkItem.find((w) => w.workItemId === workItemId);
      const record = {
        workItemId,
        organization: String(params.organization || "cloud-itonami"),
        project: String(params.project || "app-itonami-cloud-itonami-app"),
        title: String(params.title || "New OSDK Work Item"),
        capability: String(params.capability || "ui.osdk.redesign"),
        yakuwari: String(params.yakuwari || "agent-worker"),
        contentHash: String(params.contentHash || "sha256:local-osdk"),
        status: String(params.status || "ready"),
        priority: Number(params.priority ?? 2),
        submittedBy: String(params.submittedBy || "human"),
        agentRun: String(params.agentRun || "run-local-01"),
        createdAt: String(params.createdAt || now),
        updatedAt: now,
      };
      if (existing) Object.assign(existing, record);
      else this.tables.WorkItem.unshift(record);
      return { objectType: "WorkItem", primaryKey: workItemId };
    }

    if (canonical === "complete-work-item" || canonical === "review-work-item") {
      const targetId = String(
        params.WorkItem ?? params.workItem ?? params.workItemId ?? this.tables.WorkItem[0]?.workItemId ?? "wi-osdk-react-101",
      );
      const existing = this.tables.WorkItem.find((w) => w.workItemId === targetId);
      if (existing) {
        existing.status = canonical === "complete-work-item" ? "done" : "review";
        existing.updatedAt = now;
      }
      return { objectType: "WorkItem", primaryKey: targetId };
    }

    const receiptId = String(params.receiptId || this.nextId("rcpt"));
    this.tables.VerificationReceipt.unshift({
      receiptId,
      workItem: String(params.workItem || "wi-osdk-react-101"),
      agentRun: String(params.agentRun || "run-local"),
      contentHash: String(params.contentHash || "sha256:verified"),
      kind: String(params.kind || "test"),
      evidenceHash: String(params.evidenceHash || "sha256:evidence"),
      verifier: String(params.verifier || "osdk-ui"),
      userVerified: Boolean(params.userVerified ?? true),
    });
    return { objectType: "VerificationReceipt", primaryKey: receiptId };
  }

  createFetch(): typeof fetch {
    return async (input, init) => {
      const urlStr = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      const url = new URL(urlStr, "http://127.0.0.1:8788");
      const method = (init?.method ?? "GET").toUpperCase();
      const parsedBody =
        typeof init?.body === "string" && init.body.trim().length > 0
          ? (JSON.parse(init.body) as Record<string, unknown>)
          : undefined;
      const res = await this.handleRequest(method, url.pathname, parsedBody);
      return new Response(JSON.stringify(res.body), {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    };
  }
}
