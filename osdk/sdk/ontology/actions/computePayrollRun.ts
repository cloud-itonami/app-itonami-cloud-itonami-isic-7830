import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePayrollRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    grossTotal: {
      displayName: 'GrossTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    netTotal: {
      displayName: 'NetTotal';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Initiates a new payroll run for a given employer and period, computing gross-to-net with all withholdings through the PayrollProcessor-LLM sealed advisor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossTotal: ActionParam.PrimitiveType<'double'>;

    readonly netTotal?: ActionParam.PrimitiveType<'double'> | null;

    readonly periodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new payroll run for a given employer and period, computing gross-to-net with all withholdings through the PayrollProcessor-LLM sealed advisor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePayrollRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePayrollRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new payroll run for a given employer and period, computing gross-to-net with all withholdings through the PayrollProcessor-LLM sealed advisor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [employerId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossTotal
 * @param {ActionParam.PrimitiveType<"double">} [netTotal]
 * @param {ActionParam.PrimitiveType<"timestamp">} periodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePayrollRun extends ActionDefinition<computePayrollRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePayrollRun';
    description: 'Initiates a new payroll run for a given employer and period, computing gross-to-net with all withholdings through the PayrollProcessor-LLM sealed advisor.';
    displayName: 'Compute Payroll Run';
    modifiedEntities: {
      PayrollRun: {
        created: true;
        modified: false;
      };
    };
    parameters: computePayrollRun.ParamsDefinition;
    rid: 'ri.action.compute-payroll-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-payroll-run';

    signatures: computePayrollRun.Signatures;
  };
  apiName: 'computePayrollRun';
  type: 'action';
  unsanitizedApiName: 'compute-payroll-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePayrollRun: computePayrollRun = {
  apiName: 'computePayrollRun',
  type: 'action',
  unsanitizedApiName: 'compute-payroll-run',
  osdkMetadata: $osdkMetadata,
};
