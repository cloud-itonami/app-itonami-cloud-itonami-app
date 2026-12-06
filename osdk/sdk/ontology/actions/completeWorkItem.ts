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

export namespace completeWorkItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<WorkItem>;
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * work.item.complete → WorkItem review→done. POST /api/work-governance/work-items/{work-item}/complete; refused unless every required verification kind is present for the current content and AgentRun.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<WorkItem>;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * work.item.complete → WorkItem review→done. POST /api/work-governance/work-items/{work-item}/complete; refused unless every required verification kind is present for the current content and AgentRun.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeWorkItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeWorkItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * work.item.complete → WorkItem review→done. POST /api/work-governance/work-items/{work-item}/complete; refused unless every required verification kind is present for the current content and AgentRun.
 * @param {ActionParam.ObjectType<WorkItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface completeWorkItem extends ActionDefinition<completeWorkItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeWorkItem';
    description: 'work.item.complete → WorkItem review→done. POST /api/work-governance/work-items/{work-item}/complete; refused unless every required verification kind is present for the current content and AgentRun.';
    displayName: 'Work Item を完了にする';
    modifiedEntities: {
      WorkItem: {
        created: false;
        modified: true;
      };
    };
    parameters: completeWorkItem.ParamsDefinition;
    rid: 'ri.action.complete-work-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-work-item';

    signatures: completeWorkItem.Signatures;
  };
  apiName: 'completeWorkItem';
  type: 'action';
  unsanitizedApiName: 'complete-work-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeWorkItem: completeWorkItem = {
  apiName: 'completeWorkItem',
  type: 'action',
  unsanitizedApiName: 'complete-work-item',
  osdkMetadata: $osdkMetadata,
};
