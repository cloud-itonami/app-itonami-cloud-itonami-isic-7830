import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmployerEntity } from './EmployerEntity.js';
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

export namespace GovernedDisclosure {
  export type PropertyKeys =
    | 'acknowledged'
    | 'createdAt'
    | 'disclosureId'
    | 'disclosureType'
    | 'egressPermitted'
    | 'employerId'
    | 'executionMode'
    | 'governanceStatus'
    | 'scope'
    | 'servedAt'
    | 'sourceProvenanceGatePassed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly employer: $SingleLinkAccessor<EmployerEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Acknowledged'
     */
    readonly acknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureId'
     */
    readonly disclosureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DisclosureType'
     */
    readonly disclosureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmployerId'
     */
    readonly employerId: $PropType['string'] | undefined;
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
     *   display name: 'Scope'
     */
    readonly scope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServedAt'
     */
    readonly servedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceProvenanceGatePassed'
     */
    readonly sourceProvenanceGatePassed: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernedDisclosure, GovernedDisclosure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernedDisclosure.Props = keyof GovernedDisclosure.Props,
  > = $Osdk.Instance<GovernedDisclosure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernedDisclosure.Props = keyof GovernedDisclosure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernedDisclosure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernedDisclosure';
  primaryKeyApiName: 'disclosureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernedDisclosure.ObjectSet;
    props: GovernedDisclosure.Props;
    linksType: GovernedDisclosure.Links;
    strictProps: GovernedDisclosure.StrictProps;
    requiredProps: 'disclosureId';
    apiName: 'GovernedDisclosure';
    description: 'A governed disclosure event serving payroll data to the employer, ensuring the processor never makes employment or benefits-eligibility decisions.';
    displayName: 'Governed Disclosure';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      employer: $ObjectMetadata.Link<EmployerEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'disclosureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Acknowledged'
       */
      acknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureId'
       */
      disclosureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureType'
       */
      disclosureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmployerId'
       */
      employerId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Scope'
       */
      scope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServedAt'
       */
      servedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceProvenanceGatePassed'
       */
      sourceProvenanceGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernedDisclosure';
    status: 'ACTIVE';
    titleProperty: 'disclosureId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernedDisclosure = {
  type: 'object',
  apiName: 'GovernedDisclosure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'disclosureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernedDisclosure',
  },
} satisfies GovernedDisclosure & { internalDoNotUseMetadata: { rid: string } } as GovernedDisclosure;
