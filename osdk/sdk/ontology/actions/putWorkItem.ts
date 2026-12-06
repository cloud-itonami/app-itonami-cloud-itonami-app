import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { WorkItem } from '../objects/WorkItem.js';

export namespace putWorkItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentRun: {
      displayName: 'AgentRun';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capability: {
      displayName: 'Capability';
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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectToCreateOrModifyParameter: {
      displayName: 'Create or modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<WorkItem>;
    };
    organization: {
      displayName: 'Organization';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    project: {
      displayName: 'Project';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedBy: {
      displayName: 'SubmittedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
    workItemId: {
      displayName: 'WorkItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yakuwari: {
      displayName: 'Yakuwari';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * work.item.put → WorkItem. POST /api/work-governance/work-items (app session, work-governance/admin role).
   */
  export interface Params {
    readonly agentRun?: ActionParam.PrimitiveType<'string'> | null;

    readonly capability: ActionParam.PrimitiveType<'string'>;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToCreateOrModifyParameter: ActionParam.ObjectType<WorkItem>;

    readonly organization: ActionParam.PrimitiveType<'string'>;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly project: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly workItemId: ActionParam.PrimitiveType<'string'>;

    readonly yakuwari: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * work.item.put → WorkItem. POST /api/work-governance/work-items (app session, work-governance/admin role).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: putWorkItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<putWorkItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * work.item.put → WorkItem. POST /api/work-governance/work-items (app session, work-governance/admin role).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agentRun]
 * @param {ActionParam.PrimitiveType<"string">} capability
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [createdAt]
 * @param {ActionParam.ObjectType<WorkItem>} objectToCreateOrModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} organization
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"string">} project
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} [submittedBy]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} workItemId
 * @param {ActionParam.PrimitiveType<"string">} yakuwari
 */
export interface putWorkItem extends ActionDefinition<putWorkItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'putWorkItem';
    description: 'work.item.put → WorkItem. POST /api/work-governance/work-items (app session, work-governance/admin role).';
    displayName: 'Work Item を登録・更新する';
    modifiedEntities: {
      WorkItem: {
        created: false;
        modified: true;
      };
    };
    parameters: putWorkItem.ParamsDefinition;
    rid: 'ri.action.put-work-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'put-work-item';

    signatures: putWorkItem.Signatures;
  };
  apiName: 'putWorkItem';
  type: 'action';
  unsanitizedApiName: 'put-work-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const putWorkItem: putWorkItem = {
  apiName: 'putWorkItem',
  type: 'action',
  unsanitizedApiName: 'put-work-item',
  osdkMetadata: $osdkMetadata,
};
