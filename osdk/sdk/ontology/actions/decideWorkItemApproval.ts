import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decideWorkItemApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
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
   * work.item.approve → ApprovalDecision. POST …/approve/start then …/approve/finish: a human WebAuthn user-verifying ceremony bound to the item's content hash; no agent or bearer token can produce it.
   */
  export interface Params {
    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly workItem: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * work.item.approve → ApprovalDecision. POST …/approve/start then …/approve/finish: a human WebAuthn user-verifying ceremony bound to the item's content hash; no agent or bearer token can produce it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decideWorkItemApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decideWorkItemApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * work.item.approve → ApprovalDecision. POST …/approve/start then …/approve/finish: a human WebAuthn user-verifying ceremony bound to the item's content hash; no agent or bearer token can produce it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"string">} workItem
 */
export interface decideWorkItemApproval extends ActionDefinition<decideWorkItemApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decideWorkItemApproval';
    description: "work.item.approve → ApprovalDecision. POST …/approve/start then …/approve/finish: a human WebAuthn user-verifying ceremony bound to the item's content hash; no agent or bearer token can produce it.";
    displayName: 'Work Item の承認・却下を確定する（Passkey）';
    modifiedEntities: {
      ApprovalDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: decideWorkItemApproval.ParamsDefinition;
    rid: 'ri.action.decide-work-item-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decide-work-item-approval';

    signatures: decideWorkItemApproval.Signatures;
  };
  apiName: 'decideWorkItemApproval';
  type: 'action';
  unsanitizedApiName: 'decide-work-item-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const decideWorkItemApproval: decideWorkItemApproval = {
  apiName: 'decideWorkItemApproval',
  type: 'action',
  unsanitizedApiName: 'decide-work-item-approval',
  osdkMetadata: $osdkMetadata,
};
