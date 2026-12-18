import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateBotPool {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    botCount: {
      displayName: 'BotCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cacheHitRate: {
      displayName: 'CacheHitRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    pinnedModel: {
      displayName: 'PinnedModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolId: {
      displayName: 'PoolId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolName: {
      displayName: 'PoolName';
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
   * Trigger a rotation of bots within the pool, re-pinning to the current model.
   */
  export interface Params {
    readonly botCount: ActionParam.PrimitiveType<'integer'>;

    readonly cacheHitRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinnedModel: ActionParam.PrimitiveType<'string'>;

    readonly poolId: ActionParam.PrimitiveType<'string'>;

    readonly poolName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a rotation of bots within the pool, re-pinning to the current model.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateBotPool.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateBotPool.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a rotation of bots within the pool, re-pinning to the current model.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} botCount
 * @param {ActionParam.PrimitiveType<"double">} [cacheHitRate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pinnedModel
 * @param {ActionParam.PrimitiveType<"string">} poolId
 * @param {ActionParam.PrimitiveType<"string">} poolName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateBotPool extends ActionDefinition<rotateBotPool.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateBotPool';
    description: 'Trigger a rotation of bots within the pool, re-pinning to the current model.';
    displayName: 'Rotate Bot Pool';
    modifiedEntities: {
      BotPool: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateBotPool.ParamsDefinition;
    rid: 'ri.action.rotate-bot-pool';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-bot-pool';

    signatures: rotateBotPool.Signatures;
  };
  apiName: 'rotateBotPool';
  type: 'action';
  unsanitizedApiName: 'rotate-bot-pool';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateBotPool: rotateBotPool = {
  apiName: 'rotateBotPool',
  type: 'action',
  unsanitizedApiName: 'rotate-bot-pool',
  osdkMetadata: $osdkMetadata,
};
