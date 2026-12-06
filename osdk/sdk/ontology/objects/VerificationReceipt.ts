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

export namespace VerificationReceipt {
  export type PropertyKeys =
    'agentRun' | 'contentHash' | 'evidenceHash' | 'kind' | 'receiptId' | 'userVerified' | 'verifier' | 'workItem';

  export interface Links {
    readonly workItemRef: $SingleLinkAccessor<WorkItem>;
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
     *   display name: 'ContentHash'
     */
    readonly contentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Kind'
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptId'
     */
    readonly receiptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UserVerified'
     */
    readonly userVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verifier'
     */
    readonly verifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkItem'
     */
    readonly workItem: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VerificationReceipt, VerificationReceipt.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationReceipt.Props = keyof VerificationReceipt.Props,
  > = $Osdk.Instance<VerificationReceipt, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationReceipt.Props = keyof VerificationReceipt.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VerificationReceipt extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VerificationReceipt';
  primaryKeyApiName: 'receiptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VerificationReceipt.ObjectSet;
    props: VerificationReceipt.Props;
    linksType: VerificationReceipt.Links;
    strictProps: VerificationReceipt.StrictProps;
    requiredProps: 'receiptId';
    apiName: 'VerificationReceipt';
    description: undefined;
    displayName: 'Verification Receipt';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      workItemRef: $ObjectMetadata.Link<WorkItem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'receiptId';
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
       *   display name: 'ContentHash'
       */
      contentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kind'
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptId'
       */
      receiptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UserVerified'
       */
      userVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verifier'
       */
      verifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkItem'
       */
      workItem: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VerificationReceipt';
    status: 'ACTIVE';
    titleProperty: 'kind';
    type: 'object';
    visibility: undefined;
  };
}

export const VerificationReceipt = {
  type: 'object',
  apiName: 'VerificationReceipt',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'receiptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VerificationReceipt',
  },
} satisfies VerificationReceipt & { internalDoNotUseMetadata: { rid: string } } as VerificationReceipt;
