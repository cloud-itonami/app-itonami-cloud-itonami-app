import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantItonamiApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dataCategories: {
      displayName: 'DataCategories';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    endpointOrigin: {
      displayName: 'EndpointOrigin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationName: {
      displayName: 'OperationName';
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
  };

  /**
   * itonami.approval.grant → ItonamiApproval. Irreversible human-only operation consent record.
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly dataCategories: ActionParam.PrimitiveType<'string'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly endpointOrigin: ActionParam.PrimitiveType<'string'>;

    readonly operationName: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * itonami.approval.grant → ItonamiApproval. Irreversible human-only operation consent record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantItonamiApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantItonamiApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * itonami.approval.grant → ItonamiApproval. Irreversible human-only operation consent record.
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} dataCategories
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"string">} endpointOrigin
 * @param {ActionParam.PrimitiveType<"string">} operationName
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 */
export interface grantItonamiApproval extends ActionDefinition<grantItonamiApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantItonamiApproval';
    description: 'itonami.approval.grant → ItonamiApproval. Irreversible human-only operation consent record.';
    displayName: '外部操作承認を確定する';
    modifiedEntities: {
      ItonamiApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: grantItonamiApproval.ParamsDefinition;
    rid: 'ri.action.grant-itonami-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-itonami-approval';

    signatures: grantItonamiApproval.Signatures;
  };
  apiName: 'grantItonamiApproval';
  type: 'action';
  unsanitizedApiName: 'grant-itonami-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantItonamiApproval: grantItonamiApproval = {
  apiName: 'grantItonamiApproval',
  type: 'action',
  unsanitizedApiName: 'grant-itonami-approval',
  osdkMetadata: $osdkMetadata,
};
