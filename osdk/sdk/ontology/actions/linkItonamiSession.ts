import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkItonamiSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountDid: {
      displayName: 'AccountDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceId: {
      displayName: 'DeviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedAt: {
      displayName: 'LinkedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * itonami.session.link → ItonamiSession. Link an Itonami account session to this device.
   */
  export interface Params {
    readonly accountDid: ActionParam.PrimitiveType<'string'>;

    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly deviceId: ActionParam.PrimitiveType<'string'>;

    readonly linkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * itonami.session.link → ItonamiSession. Link an Itonami account session to this device.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkItonamiSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkItonamiSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * itonami.session.link → ItonamiSession. Link an Itonami account session to this device.
 * @param {ActionParam.PrimitiveType<"string">} accountDid
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"string">} deviceId
 * @param {ActionParam.PrimitiveType<"timestamp">} linkedAt
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface linkItonamiSession extends ActionDefinition<linkItonamiSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkItonamiSession';
    description: 'itonami.session.link → ItonamiSession. Link an Itonami account session to this device.';
    displayName: 'セッションを連携する';
    modifiedEntities: {
      ItonamiSession: {
        created: true;
        modified: false;
      };
    };
    parameters: linkItonamiSession.ParamsDefinition;
    rid: 'ri.action.link-itonami-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-itonami-session';

    signatures: linkItonamiSession.Signatures;
  };
  apiName: 'linkItonamiSession';
  type: 'action';
  unsanitizedApiName: 'link-itonami-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkItonamiSession: linkItonamiSession = {
  apiName: 'linkItonamiSession',
  type: 'action',
  unsanitizedApiName: 'link-itonami-session',
  osdkMetadata: $osdkMetadata,
};
