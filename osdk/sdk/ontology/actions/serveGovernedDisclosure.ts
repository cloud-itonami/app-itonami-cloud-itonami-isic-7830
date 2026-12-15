import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace serveGovernedDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureId: {
      displayName: 'DisclosureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosureType: {
      displayName: 'DisclosureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    employerId: {
      displayName: 'EmployerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scope: {
      displayName: 'Scope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    servedAt: {
      displayName: 'ServedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceProvenanceGatePassed: {
      displayName: 'SourceProvenanceGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Serves payroll data to the employer as a governed disclosure, ensuring source-provenance-gate validation and confirming no employment or benefits-eligibility decision is made.
   */
  export interface Params {
    readonly acknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureId: ActionParam.PrimitiveType<'string'>;

    readonly disclosureType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scope: ActionParam.PrimitiveType<'string'>;

    readonly servedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceProvenanceGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Serves payroll data to the employer as a governed disclosure, ensuring source-provenance-gate validation and confirming no employment or benefits-eligibility decision is made.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: serveGovernedDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<serveGovernedDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Serves payroll data to the employer as a governed disclosure, ensuring source-provenance-gate validation and confirming no employment or benefits-eligibility decision is made.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureId
 * @param {ActionParam.PrimitiveType<"string">} disclosureType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [employerId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} scope
 * @param {ActionParam.PrimitiveType<"timestamp">} servedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [sourceProvenanceGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface serveGovernedDisclosure extends ActionDefinition<serveGovernedDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'serveGovernedDisclosure';
    description: 'Serves payroll data to the employer as a governed disclosure, ensuring source-provenance-gate validation and confirming no employment or benefits-eligibility decision is made.';
    displayName: 'Serve Governed Disclosure';
    modifiedEntities: {
      GovernedDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: serveGovernedDisclosure.ParamsDefinition;
    rid: 'ri.action.serve-governed-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'serve-governed-disclosure';

    signatures: serveGovernedDisclosure.Signatures;
  };
  apiName: 'serveGovernedDisclosure';
  type: 'action';
  unsanitizedApiName: 'serve-governed-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const serveGovernedDisclosure: serveGovernedDisclosure = {
  apiName: 'serveGovernedDisclosure',
  type: 'action',
  unsanitizedApiName: 'serve-governed-disclosure',
  osdkMetadata: $osdkMetadata,
};
