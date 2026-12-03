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

export namespace ManimaniRecording {
  export type PropertyKeys =
    'actorKind' | 'credentialRedactionEnabled' | 'recordingId' | 'sessionId' | 'startedAt' | 'status';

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
     *   display name: 'CredentialRedactionEnabled'
     */
    readonly credentialRedactionEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordingId'
     */
    readonly recordingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManimaniRecording, ManimaniRecording.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManimaniRecording.Props = keyof ManimaniRecording.Props,
  > = $Osdk.Instance<ManimaniRecording, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManimaniRecording.Props = keyof ManimaniRecording.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManimaniRecording extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManimaniRecording';
  primaryKeyApiName: 'recordingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManimaniRecording.ObjectSet;
    props: ManimaniRecording.Props;
    linksType: ManimaniRecording.Links;
    strictProps: ManimaniRecording.StrictProps;
    requiredProps: 'recordingId';
    apiName: 'ManimaniRecording';
    description: undefined;
    displayName: 'Manimani Recording';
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
    primaryKeyApiName: 'recordingId';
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
       *   display name: 'CredentialRedactionEnabled'
       */
      credentialRedactionEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordingId'
       */
      recordingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ManimaniRecording';
    status: 'ACTIVE';
    titleProperty: 'recordingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManimaniRecording = {
  type: 'object',
  apiName: 'ManimaniRecording',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManimaniRecording',
  },
} satisfies ManimaniRecording & { internalDoNotUseMetadata: { rid: string } } as ManimaniRecording;
