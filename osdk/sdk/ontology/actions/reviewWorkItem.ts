import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewWorkItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    receiptId: {
      displayName: 'ReceiptId';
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
   * work.item.review → VerificationReceipt(kind=review). POST …/review/start then …/review/finish: a human WebAuthn ceremony.
   */
  export interface Params {
    readonly receiptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly workItem: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * work.item.review → VerificationReceipt(kind=review). POST …/review/start then …/review/finish: a human WebAuthn ceremony.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewWorkItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewWorkItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * work.item.review → VerificationReceipt(kind=review). POST …/review/start then …/review/finish: a human WebAuthn ceremony.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [receiptId]
 * @param {ActionParam.PrimitiveType<"string">} workItem
 */
export interface reviewWorkItem extends ActionDefinition<reviewWorkItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewWorkItem';
    description: 'work.item.review → VerificationReceipt(kind=review). POST …/review/start then …/review/finish: a human WebAuthn ceremony.';
    displayName: 'Work Item のレビューを確定する（Passkey）';
    modifiedEntities: {
      VerificationReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewWorkItem.ParamsDefinition;
    rid: 'ri.action.review-work-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-work-item';

    signatures: reviewWorkItem.Signatures;
  };
  apiName: 'reviewWorkItem';
  type: 'action';
  unsanitizedApiName: 'review-work-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewWorkItem: reviewWorkItem = {
  apiName: 'reviewWorkItem',
  type: 'action',
  unsanitizedApiName: 'review-work-item',
  osdkMetadata: $osdkMetadata,
};
