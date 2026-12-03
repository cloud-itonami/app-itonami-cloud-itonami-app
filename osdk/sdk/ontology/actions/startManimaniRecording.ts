import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startManimaniRecording {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialRedactionEnabled: {
      displayName: 'CredentialRedactionEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordingId: {
      displayName: 'RecordingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * manimani.recording.start → ManimaniRecording. Start Manimani capture with credential redaction.
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly credentialRedactionEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly recordingId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * manimani.recording.start → ManimaniRecording. Start Manimani capture with credential redaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startManimaniRecording.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startManimaniRecording.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * manimani.recording.start → ManimaniRecording. Start Manimani capture with credential redaction.
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"boolean">} credentialRedactionEnabled
 * @param {ActionParam.PrimitiveType<"string">} recordingId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface startManimaniRecording extends ActionDefinition<startManimaniRecording.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startManimaniRecording';
    description: 'manimani.recording.start → ManimaniRecording. Start Manimani capture with credential redaction.';
    displayName: 'Manimani 録画を開始する';
    modifiedEntities: {
      ManimaniRecording: {
        created: true;
        modified: false;
      };
    };
    parameters: startManimaniRecording.ParamsDefinition;
    rid: 'ri.action.start-manimani-recording';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-manimani-recording';

    signatures: startManimaniRecording.Signatures;
  };
  apiName: 'startManimaniRecording';
  type: 'action';
  unsanitizedApiName: 'start-manimani-recording';
  osdkMetadata: typeof $osdkMetadata;
}

export const startManimaniRecording: startManimaniRecording = {
  apiName: 'startManimaniRecording',
  type: 'action',
  unsanitizedApiName: 'start-manimani-recording',
  osdkMetadata: $osdkMetadata,
};
