// Generated from the Maker action metadata.
export const actions = {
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
