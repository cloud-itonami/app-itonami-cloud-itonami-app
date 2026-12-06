import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWorkVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentRun: {
      displayName: 'AgentRun';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kind: {
      displayName: 'Kind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptId: {
      displayName: 'ReceiptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    userVerified: {
      displayName: 'UserVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    verifier: {
      displayName: 'Verifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workItem: {
      displayName: 'WorkItem';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * work.verification.record → VerificationReceipt. POST /api/work-governance/work-items/{work-item}/verifications. Review evidence is refused here; it needs the Passkey review route.
   */
  export interface Params {
    readonly agentRun: ActionParam.PrimitiveType<'string'>;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly receiptId: ActionParam.PrimitiveType<'string'>;

    readonly userVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly verifier: ActionParam.PrimitiveType<'string'>;

    readonly workItem: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * work.verification.record → VerificationReceipt. POST /api/work-governance/work-items/{work-item}/verifications. Review evidence is refused here; it needs the Passkey review route.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWorkVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWorkVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * work.verification.record → VerificationReceipt. POST /api/work-governance/work-items/{work-item}/verifications. Review evidence is refused here; it needs the Passkey review route.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentRun
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} receiptId
 * @param {ActionParam.PrimitiveType<"boolean">} [userVerified]
 * @param {ActionParam.PrimitiveType<"string">} verifier
 * @param {ActionParam.PrimitiveType<"string">} workItem
 */
export interface recordWorkVerification extends ActionDefinition<recordWorkVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWorkVerification';
    description: 'work.verification.record → VerificationReceipt. POST /api/work-governance/work-items/{work-item}/verifications. Review evidence is refused here; it needs the Passkey review route.';
    displayName: '検証証跡を記録する';
    modifiedEntities: {
      VerificationReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWorkVerification.ParamsDefinition;
    rid: 'ri.action.record-work-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-work-verification';

    signatures: recordWorkVerification.Signatures;
  };
  apiName: 'recordWorkVerification';
  type: 'action';
  unsanitizedApiName: 'record-work-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWorkVerification: recordWorkVerification = {
  apiName: 'recordWorkVerification',
  type: 'action',
  unsanitizedApiName: 'record-work-verification',
  osdkMetadata: $osdkMetadata,
};
