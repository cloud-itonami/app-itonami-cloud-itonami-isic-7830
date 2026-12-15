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

export namespace WithholdingRecord {
  export type PropertyKeys =
    | 'amount'
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gatePassed'
    | 'governanceStatus'
    | 'rate'
    | 'runId'
    | 'taxType'
    | 'updatedAt'
    | 'validationDigest'
    | 'withholdingId';

  export interface Links {
    readonly payrollRun: $SingleLinkAccessor<PayrollRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GatePassed'
     */
    readonly gatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rate'
     */
    readonly rate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxType'
     */
    readonly taxType: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WithholdingId'
     */
    readonly withholdingId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WithholdingRecord, WithholdingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WithholdingRecord.Props = keyof WithholdingRecord.Props,
  > = $Osdk.Instance<WithholdingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WithholdingRecord.Props = keyof WithholdingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WithholdingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WithholdingRecord';
  primaryKeyApiName: 'withholdingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WithholdingRecord.ObjectSet;
    props: WithholdingRecord.Props;
    linksType: WithholdingRecord.Links;
    strictProps: WithholdingRecord.StrictProps;
    requiredProps: 'withholdingId';
    apiName: 'WithholdingRecord';
    description: 'A single tax withholding line item computed during a payroll run, gated by the tax-withholding-calculation-gate policy.';
    displayName: 'Withholding Record';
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
    primaryKeyApiName: 'withholdingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GatePassed'
       */
      gatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rate'
       */
      rate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxType'
       */
      taxType: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WithholdingId'
       */
      withholdingId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.WithholdingRecord';
    status: 'ACTIVE';
    titleProperty: 'withholdingId';
    type: 'object';
    visibility: undefined;
  };
}

export const WithholdingRecord = {
  type: 'object',
  apiName: 'WithholdingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'withholdingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WithholdingRecord',
  },
} satisfies WithholdingRecord & { internalDoNotUseMetadata: { rid: string } } as WithholdingRecord;
