import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BotPool } from './BotPool.js';
import type { DurableRun } from './DurableRun.js';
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

export namespace ProviderConnection {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'connectionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointOrigin'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastHealthCheckAt'
    | 'ontologyVerificationState'
    | 'poolId'
    | 'providerName'
    | 'repositoryAnchorId'
    | 'retryBudget'
    | 'reviewed'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly pool: $SingleLinkAccessor<BotPool>;
    readonly run: $SingleLinkAccessor<DurableRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConnectionId'
     */
    readonly connectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointOrigin'
     */
    readonly endpointOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckAt'
     */
    readonly lastHealthCheckAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PoolId'
     */
    readonly poolId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderName'
     */
    readonly providerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetryBudget'
     */
    readonly retryBudget: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Reviewed'
     */
    readonly reviewed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProviderConnection, ProviderConnection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderConnection.Props = keyof ProviderConnection.Props,
  > = $Osdk.Instance<ProviderConnection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderConnection.Props = keyof ProviderConnection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderConnection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderConnection';
  primaryKeyApiName: 'connectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderConnection.ObjectSet;
    props: ProviderConnection.Props;
    linksType: ProviderConnection.Links;
    strictProps: ProviderConnection.StrictProps;
    requiredProps: 'connectionId';
    apiName: 'ProviderConnection';
    description: 'A reviewed connection to an external provider (Murakumo, Kotobase, OpenRouter, etc.) with explicit authority boundaries.';
    displayName: 'Provider Connection';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      pool: $ObjectMetadata.Link<BotPool, false>;
      run: $ObjectMetadata.Link<DurableRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'connectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConnectionId'
       */
      connectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointOrigin'
       */
      endpointOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckAt'
       */
      lastHealthCheckAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PoolId'
       */
      poolId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderName'
       */
      providerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetryBudget'
       */
      retryBudget: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Reviewed'
       */
      reviewed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProviderConnection';
    status: 'ACTIVE';
    titleProperty: 'connectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderConnection = {
  type: 'object',
  apiName: 'ProviderConnection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'connectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderConnection',
  },
} satisfies ProviderConnection & { internalDoNotUseMetadata: { rid: string } } as ProviderConnection;
