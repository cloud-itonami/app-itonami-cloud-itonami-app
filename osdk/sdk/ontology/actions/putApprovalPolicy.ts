import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ApprovalPolicy } from '../objects/ApprovalPolicy.js';

export namespace putApprovalPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalPolicyId: {
      displayName: 'ApprovalPolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capability: {
      displayName: 'Capability';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eligibleRoles: {
      displayName: 'EligibleRoles';
      multiplicity: true;
      nullable: false;
      type: 'string';
    };
    minimum: {
      displayName: 'Minimum';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    objectToCreateOrModifyParameter: {
      displayName: 'Create or modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ApprovalPolicy>;
    };
    organization: {
      displayName: 'Organization';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rejectionMode: {
      displayName: 'RejectionMode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresUserVerification: {
      displayName: 'RequiresUserVerification';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    separationOfDuties: {
      displayName: 'SeparationOfDuties';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * approval.policy.put → ApprovalPolicy. POST /api/work-governance/approval-policies (app session, admin role).
   */
  export interface Params {
    readonly approvalPolicyId: ActionParam.PrimitiveType<'string'>;

    readonly capability: ActionParam.PrimitiveType<'string'>;

    readonly eligibleRoles: ReadonlyArray<ActionParam.PrimitiveType<'string'>>;

    readonly minimum?: ActionParam.PrimitiveType<'integer'> | null;

    readonly objectToCreateOrModifyParameter: ActionParam.ObjectType<ApprovalPolicy>;

    readonly organization: ActionParam.PrimitiveType<'string'>;

    readonly rejectionMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresUserVerification?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly separationOfDuties?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * approval.policy.put → ApprovalPolicy. POST /api/work-governance/approval-policies (app session, admin role).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: putApprovalPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<putApprovalPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * approval.policy.put → ApprovalPolicy. POST /api/work-governance/approval-policies (app session, admin role).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalPolicyId
 * @param {ActionParam.PrimitiveType<"string">} capability
 * @param {ActionParam.PrimitiveType<"string">} eligibleRoles
 * @param {ActionParam.PrimitiveType<"integer">} [minimum]
 * @param {ActionParam.ObjectType<ApprovalPolicy>} objectToCreateOrModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} organization
 * @param {ActionParam.PrimitiveType<"string">} [rejectionMode]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresUserVerification]
 * @param {ActionParam.PrimitiveType<"boolean">} [separationOfDuties]
 */
export interface putApprovalPolicy extends ActionDefinition<putApprovalPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'putApprovalPolicy';
    description: 'approval.policy.put → ApprovalPolicy. POST /api/work-governance/approval-policies (app session, admin role).';
    displayName: '承認ポリシーを登録・更新する';
    modifiedEntities: {
      ApprovalPolicy: {
        created: false;
        modified: true;
      };
    };
    parameters: putApprovalPolicy.ParamsDefinition;
    rid: 'ri.action.put-approval-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'put-approval-policy';

    signatures: putApprovalPolicy.Signatures;
  };
  apiName: 'putApprovalPolicy';
  type: 'action';
  unsanitizedApiName: 'put-approval-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const putApprovalPolicy: putApprovalPolicy = {
  apiName: 'putApprovalPolicy',
  type: 'action',
  unsanitizedApiName: 'put-approval-policy',
  osdkMetadata: $osdkMetadata,
};
