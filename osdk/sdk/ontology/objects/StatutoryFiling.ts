import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PayrollRun } from './PayrollRun.js';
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

export namespace StatutoryFiling {
  export type PropertyKeys =
    | 'createdAt'
    | 'deadline'
    | 'deadlineGatePassed'
    | 'egressPermitted'
    | 'executionMode'
    | 'filingId'
    | 'formType'
    | 'governanceStatus'
    | 'runId'
    | 'status'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly payrollRun: $SingleLinkAccessor<PayrollRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Deadline'
     */
    readonly deadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeadlineGatePassed'
     */
    readonly deadlineGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingId'
     */
    readonly filingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FormType'
     */
    readonly formType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatutoryFiling, StatutoryFiling.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFiling.Props = keyof StatutoryFiling.Props,
  > = $Osdk.Instance<StatutoryFiling, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFiling.Props = keyof StatutoryFiling.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutoryFiling extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutoryFiling';
  primaryKeyApiName: 'filingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutoryFiling.ObjectSet;
    props: StatutoryFiling.Props;
    linksType: StatutoryFiling.Links;
    strictProps: StatutoryFiling.StrictProps;
    requiredProps: 'filingId';
    apiName: 'StatutoryFiling';
    description: 'A government-mandated filing (e.g., W-2, 941, 1099) submitted by the payroll processor on behalf of the employer, gated by the filing-deadline-gate.';
    displayName: 'Statutory Filing';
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
      payrollRun: $ObjectMetadata.Link<PayrollRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'filingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Deadline'
       */
      deadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeadlineGatePassed'
       */
      deadlineGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingId'
       */
      filingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormType'
       */
      formType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.StatutoryFiling';
    status: 'ACTIVE';
    titleProperty: 'filingId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutoryFiling = {
  type: 'object',
  apiName: 'StatutoryFiling',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'filingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutoryFiling',
  },
} satisfies StatutoryFiling & { internalDoNotUseMetadata: { rid: string } } as StatutoryFiling;
