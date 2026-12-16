import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataCategories: {
      displayName: 'DataCategories';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointOrigin: {
      displayName: 'EndpointOrigin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationName: {
      displayName: 'OperationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an explicit authority decision on a pending approval gate.
   */
  export interface Params {
    readonly actorKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataCategories?: ActionParam.PrimitiveType<'string'> | null;

    readonly decision?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointOrigin: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an explicit authority decision on a pending approval gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an explicit authority decision on a pending approval gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorKind]
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dataCategories]
 * @param {ActionParam.PrimitiveType<"string">} [decision]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointOrigin
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} operationName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantApproval extends ActionDefinition<grantApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantApproval';
    description: 'Record an explicit authority decision on a pending approval gate.';
    displayName: 'Grant Approval';
    modifiedEntities: {
      ItonamiApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: grantApproval.ParamsDefinition;
    rid: 'ri.action.grant-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-approval';

    signatures: grantApproval.Signatures;
  };
  apiName: 'grantApproval';
  type: 'action';
  unsanitizedApiName: 'grant-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantApproval: grantApproval = {
  apiName: 'grantApproval',
  type: 'action',
  unsanitizedApiName: 'grant-approval',
  osdkMetadata: $osdkMetadata,
};
