import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkItem } from './WorkItem.js';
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

export namespace ApprovalDecision {
  export type PropertyKeys =
    'actor' | 'contentHash' | 'decision' | 'decisionId' | 'policy' | 'userVerified' | 'workItem';

  export interface Links {
    readonly approvedWorkItem: $SingleLinkAccessor<WorkItem>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Actor'
     */
    readonly actor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentHash'
     */
    readonly contentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Decision'
     */
    readonly decision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Policy'
     */
    readonly policy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UserVerified'
     */
    readonly userVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkItem'
     */
    readonly workItem: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ApprovalDecision, ApprovalDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalDecision.Props = keyof ApprovalDecision.Props,
  > = $Osdk.Instance<ApprovalDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalDecision.Props = keyof ApprovalDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApprovalDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApprovalDecision';
  primaryKeyApiName: 'decisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApprovalDecision.ObjectSet;
    props: ApprovalDecision.Props;
    linksType: ApprovalDecision.Links;
    strictProps: ApprovalDecision.StrictProps;
    requiredProps: 'decisionId';
    apiName: 'ApprovalDecision';
    description: undefined;
    displayName: 'Approval Decision';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      approvedWorkItem: $ObjectMetadata.Link<WorkItem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'decisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Actor'
       */
      actor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentHash'
       */
      contentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Decision'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Policy'
       */
      policy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UserVerified'
       */
      userVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkItem'
       */
      workItem: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ApprovalDecision';
    status: 'ACTIVE';
    titleProperty: 'decision';
    type: 'object';
    visibility: undefined;
  };
}

export const ApprovalDecision = {
  type: 'object',
  apiName: 'ApprovalDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'decisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApprovalDecision',
  },
} satisfies ApprovalDecision & { internalDoNotUseMetadata: { rid: string } } as ApprovalDecision;
