import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ApprovalPolicy {
  export type PropertyKeys =
    | 'approvalPolicyId'
    | 'capability'
    | 'eligibleRoles'
    | 'minimum'
    | 'organization'
    | 'rejectionMode'
    | 'requiresUserVerification'
    | 'separationOfDuties';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalPolicyId'
     */
    readonly approvalPolicyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Capability'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibleRoles'
     */
    readonly eligibleRoles: $PropType['string'][] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Minimum'
     */
    readonly minimum: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Organization'
     */
    readonly organization: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RejectionMode'
     */
    readonly rejectionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresUserVerification'
     */
    readonly requiresUserVerification: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeparationOfDuties'
     */
    readonly separationOfDuties: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ApprovalPolicy, ApprovalPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalPolicy.Props = keyof ApprovalPolicy.Props,
  > = $Osdk.Instance<ApprovalPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalPolicy.Props = keyof ApprovalPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApprovalPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApprovalPolicy';
  primaryKeyApiName: 'approvalPolicyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApprovalPolicy.ObjectSet;
    props: ApprovalPolicy.Props;
    linksType: ApprovalPolicy.Links;
    strictProps: ApprovalPolicy.StrictProps;
    requiredProps: 'approvalPolicyId';
    apiName: 'ApprovalPolicy';
    description: undefined;
    displayName: 'Approval Policy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'approvalPolicyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalPolicyId'
       */
      approvalPolicyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capability'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibleRoles'
       */
      eligibleRoles: $PropertyDef<'string', 'nullable', 'array'>;
      /**
       *   property status: active
       *
       *   display name: 'Minimum'
       */
      minimum: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Organization'
       */
      organization: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RejectionMode'
       */
      rejectionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresUserVerification'
       */
      requiresUserVerification: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeparationOfDuties'
       */
      separationOfDuties: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.ApprovalPolicy';
    status: 'ACTIVE';
    titleProperty: 'capability';
    type: 'object';
    visibility: undefined;
  };
}

export const ApprovalPolicy = {
  type: 'object',
  apiName: 'ApprovalPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'approvalPolicyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApprovalPolicy',
  },
} satisfies ApprovalPolicy & { internalDoNotUseMetadata: { rid: string } } as ApprovalPolicy;
