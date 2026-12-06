import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VerificationReceipt } from './VerificationReceipt.js';
import type { ApprovalDecision } from './ApprovalDecision.js';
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

export namespace WorkItem {
  export type PropertyKeys =
    | 'agentRun'
    | 'capability'
    | 'contentHash'
    | 'createdAt'
    | 'organization'
    | 'priority'
    | 'project'
    | 'status'
    | 'submittedBy'
    | 'title'
    | 'updatedAt'
    | 'workItemId'
    | 'yakuwari';

  export interface Links {
    readonly approvalDecisions: ApprovalDecision.ObjectSet;
    readonly verifications: VerificationReceipt.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgentRun'
     */
    readonly agentRun: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Capability'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentHash'
     */
    readonly contentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Organization'
     */
    readonly organization: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Priority'
     */
    readonly priority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Project'
     */
    readonly project: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedBy'
     */
    readonly submittedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkItemId'
     */
    readonly workItemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Yakuwari'
     */
    readonly yakuwari: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkItem, WorkItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkItem.Props = keyof WorkItem.Props,
  > = $Osdk.Instance<WorkItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkItem.Props = keyof WorkItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkItem';
  primaryKeyApiName: 'workItemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkItem.ObjectSet;
    props: WorkItem.Props;
    linksType: WorkItem.Links;
    strictProps: WorkItem.StrictProps;
    requiredProps: 'workItemId';
    apiName: 'WorkItem';
    description: undefined;
    displayName: 'Work Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      approvalDecisions: $ObjectMetadata.Link<ApprovalDecision, true>;
      verifications: $ObjectMetadata.Link<VerificationReceipt, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workItemId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgentRun'
       */
      agentRun: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capability'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentHash'
       */
      contentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Organization'
       */
      organization: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Priority'
       */
      priority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Project'
       */
      project: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedBy'
       */
      submittedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkItemId'
       */
      workItemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Yakuwari'
       */
      yakuwari: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkItem = {
  type: 'object',
  apiName: 'WorkItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workItemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkItem',
  },
} satisfies WorkItem & { internalDoNotUseMetadata: { rid: string } } as WorkItem;
