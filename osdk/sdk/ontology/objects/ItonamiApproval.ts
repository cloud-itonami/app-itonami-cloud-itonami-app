import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ItonamiSession } from './ItonamiSession.js';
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

export namespace ItonamiApproval {
  export type PropertyKeys =
    | 'actorKind'
    | 'approvalId'
    | 'dataCategories'
    | 'decidedAt'
    | 'decision'
    | 'endpointOrigin'
    | 'operationName'
    | 'sessionId';

  export interface Links {
    readonly session: $SingleLinkAccessor<ItonamiSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorKind'
     */
    readonly actorKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalId'
     */
    readonly approvalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DataCategories'
     */
    readonly dataCategories: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Decision'
     */
    readonly decision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointOrigin'
     */
    readonly endpointOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationName'
     */
    readonly operationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ItonamiApproval, ItonamiApproval.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiApproval.Props = keyof ItonamiApproval.Props,
  > = $Osdk.Instance<ItonamiApproval, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiApproval.Props = keyof ItonamiApproval.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiApproval extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiApproval';
  primaryKeyApiName: 'approvalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiApproval.ObjectSet;
    props: ItonamiApproval.Props;
    linksType: ItonamiApproval.Links;
    strictProps: ItonamiApproval.StrictProps;
    requiredProps: 'approvalId';
    apiName: 'ItonamiApproval';
    description: undefined;
    displayName: 'Itonami Approval';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      session: $ObjectMetadata.Link<ItonamiSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'approvalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorKind'
       */
      actorKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalId'
       */
      approvalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataCategories'
       */
      dataCategories: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Decision'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointOrigin'
       */
      endpointOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationName'
       */
      operationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiApproval';
    status: 'ACTIVE';
    titleProperty: 'operationName';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiApproval = {
  type: 'object',
  apiName: 'ItonamiApproval',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'approvalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiApproval',
  },
} satisfies ItonamiApproval & { internalDoNotUseMetadata: { rid: string } } as ItonamiApproval;
