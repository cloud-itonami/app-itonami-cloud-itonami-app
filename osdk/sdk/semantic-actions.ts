// Generated from the Maker action metadata.
export const actions = {
  "complete-work-item": {
    "displayName": "Work Item を完了にする",
    "parameters": [
      {
        "name": "objectToModifyParameter",
        "displayName": "Modify object",
        "required": true
      },
      {
        "name": "status",
        "displayName": "Status",
        "required": true
      }
    ]
  },
  "decide-work-item-approval": {
    "displayName": "Work Item の承認・却下を確定する（Passkey）",
    "parameters": [
      {
        "name": "workItem",
        "displayName": "WorkItem",
        "required": true
      },
      {
        "name": "decision",
        "displayName": "Decision",
        "required": true
      },
      {
        "name": "decisionId",
        "displayName": "DecisionId",
        "required": false
      }
    ]
  },
  "grant-itonami-approval": {
    "displayName": "外部操作承認を確定する",
    "parameters": [
      {
        "name": "approvalId",
        "displayName": "ApprovalId",
        "required": true
      },
      {
        "name": "sessionId",
        "displayName": "SessionId",
        "required": true
      },
      {
        "name": "operationName",
        "displayName": "OperationName",
        "required": true
      },
      {
        "name": "endpointOrigin",
        "displayName": "EndpointOrigin",
        "required": true
      },
      {
        "name": "dataCategories",
        "displayName": "DataCategories",
        "required": true
      },
      {
        "name": "actorKind",
        "displayName": "ActorKind",
        "required": true
      },
      {
        "name": "decision",
        "displayName": "Decision",
        "required": true
      },
      {
        "name": "decidedAt",
        "displayName": "DecidedAt",
        "required": true
      }
    ]
  },
  "link-itonami-session": {
    "displayName": "セッションを連携する",
    "parameters": [
      {
        "name": "sessionId",
        "displayName": "SessionId",
        "required": true
      },
      {
        "name": "accountDid",
        "displayName": "AccountDid",
        "required": true
      },
      {
        "name": "deviceId",
        "displayName": "DeviceId",
        "required": true
      },
      {
        "name": "status",
        "displayName": "Status",
        "required": true
      },
      {
        "name": "linkedAt",
        "displayName": "LinkedAt",
        "required": true
      },
      {
        "name": "actorKind",
        "displayName": "ActorKind",
        "required": true
      }
    ]
  },
  "put-approval-policy": {
    "displayName": "承認ポリシーを登録・更新する",
    "parameters": [
      {
        "name": "objectToCreateOrModifyParameter",
        "displayName": "Create or modify object",
        "required": true
      },
      {
        "name": "approvalPolicyId",
        "displayName": "ApprovalPolicyId",
        "required": true
      },
      {
        "name": "organization",
        "displayName": "Organization",
        "required": true
      },
      {
        "name": "capability",
        "displayName": "Capability",
        "required": true
      },
      {
        "name": "eligibleRoles",
        "displayName": "EligibleRoles",
        "required": true
      },
      {
        "name": "minimum",
        "displayName": "Minimum",
        "required": false
      },
      {
        "name": "requiresUserVerification",
        "displayName": "RequiresUserVerification",
        "required": false
      },
      {
        "name": "separationOfDuties",
        "displayName": "SeparationOfDuties",
        "required": false
      },
      {
        "name": "rejectionMode",
        "displayName": "RejectionMode",
        "required": false
      }
    ]
  },
  "put-work-item": {
    "displayName": "Work Item を登録・更新する",
    "parameters": [
      {
        "name": "objectToCreateOrModifyParameter",
        "displayName": "Create or modify object",
        "required": true
      },
      {
        "name": "workItemId",
        "displayName": "WorkItemId",
        "required": true
      },
      {
        "name": "organization",
        "displayName": "Organization",
        "required": true
      },
      {
        "name": "project",
        "displayName": "Project",
        "required": true
      },
      {
        "name": "title",
        "displayName": "Title",
        "required": true
      },
      {
        "name": "capability",
        "displayName": "Capability",
        "required": true
      },
      {
        "name": "yakuwari",
        "displayName": "Yakuwari",
        "required": true
      },
      {
        "name": "contentHash",
        "displayName": "ContentHash",
        "required": true
      },
      {
        "name": "status",
        "displayName": "Status",
        "required": false
      },
      {
        "name": "priority",
        "displayName": "Priority",
        "required": false
      },
      {
        "name": "submittedBy",
        "displayName": "SubmittedBy",
        "required": false
      },
      {
        "name": "agentRun",
        "displayName": "AgentRun",
        "required": false
      },
      {
        "name": "createdAt",
        "displayName": "CreatedAt",
        "required": false
      },
      {
        "name": "updatedAt",
        "displayName": "UpdatedAt",
        "required": false
      }
    ]
  },
  "record-work-verification": {
    "displayName": "検証証跡を記録する",
    "parameters": [
      {
        "name": "receiptId",
        "displayName": "ReceiptId",
        "required": true
      },
      {
        "name": "workItem",
        "displayName": "WorkItem",
        "required": true
      },
      {
        "name": "agentRun",
        "displayName": "AgentRun",
        "required": true
      },
      {
        "name": "contentHash",
        "displayName": "ContentHash",
        "required": true
      },
      {
        "name": "kind",
        "displayName": "Kind",
        "required": true
      },
      {
        "name": "evidenceHash",
        "displayName": "EvidenceHash",
        "required": true
      },
      {
        "name": "verifier",
        "displayName": "Verifier",
        "required": true
      },
      {
        "name": "userVerified",
        "displayName": "UserVerified",
        "required": false
      }
    ]
  },
  "review-work-item": {
    "displayName": "Work Item のレビューを確定する（Passkey）",
    "parameters": [
      {
        "name": "workItem",
        "displayName": "WorkItem",
        "required": true
      },
      {
        "name": "receiptId",
        "displayName": "ReceiptId",
        "required": false
      }
    ]
  },
  "start-manimani-recording": {
    "displayName": "Manimani 録画を開始する",
    "parameters": [
      {
        "name": "recordingId",
        "displayName": "RecordingId",
        "required": true
      },
      {
        "name": "sessionId",
        "displayName": "SessionId",
        "required": true
      },
      {
        "name": "status",
        "displayName": "Status",
        "required": true
      },
      {
        "name": "credentialRedactionEnabled",
        "displayName": "CredentialRedactionEnabled",
        "required": true
      },
      {
        "name": "actorKind",
        "displayName": "ActorKind",
        "required": true
      },
      {
        "name": "startedAt",
        "displayName": "StartedAt",
        "required": true
      }
    ]
  }
} as const;
