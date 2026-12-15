import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7830 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPayrollRun = defineObject({
  apiName: "PayrollRun",
  displayName: "Payroll Run",
  pluralDisplayName: "Payroll Runs",
  description: "A single payroll processing cycle (gross → withholding → net) executed by the payroll processor for a given period.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    periodStart: ts(),
    periodEnd: ts(),
    grossTotal: dbl(),
    netTotal: dbl(),
    status: str(),
    employerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmployerEntity = defineObject({
  apiName: "EmployerEntity",
  displayName: "Employer Entity",
  pluralDisplayName: "Employer Entitys",
  description: "The legal employer who retains employment authority and benefits eligibility decisions; the payroll processor computes but never decides.",
  primaryKeyPropertyApiName: "employerId",
  titlePropertyApiName: "employerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    employerId: str(),
    legalName: str(),
    jurisdiction: str(),
    einNumber: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWithholdingRecord = defineObject({
  apiName: "WithholdingRecord",
  displayName: "Withholding Record",
  pluralDisplayName: "Withholding Records",
  description: "A single tax withholding line item computed during a payroll run, gated by the tax-withholding-calculation-gate policy.",
  primaryKeyPropertyApiName: "withholdingId",
  titlePropertyApiName: "withholdingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    withholdingId: str(),
    taxType: str(),
    amount: dbl(),
    rate: dbl(),
    gatePassed: bool(),
    computedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryFiling = defineObject({
  apiName: "StatutoryFiling",
  displayName: "Statutory Filing",
  pluralDisplayName: "Statutory Filings",
  description: "A government-mandated filing (e.g., W-2, 941, 1099) submitted by the payroll processor on behalf of the employer, gated by the filing-deadline-gate.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    formType: str(),
    deadline: ts(),
    submittedAt: ts(),
    deadlineGatePassed: bool(),
    status: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing every governed action, computation, and disclosure event.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    sourceProvenance: str(),
    occurredAt: ts(),
    immutable: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernedDisclosure = defineObject({
  apiName: "GovernedDisclosure",
  displayName: "Governed Disclosure",
  pluralDisplayName: "Governed Disclosures",
  description: "A governed disclosure event serving payroll data to the employer, ensuring the processor never makes employment or benefits-eligibility decisions.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    disclosureType: str(),
    servedAt: ts(),
    scope: str(),
    sourceProvenanceGatePassed: bool(),
    acknowledged: bool(),
    employerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEmployerPayrollRuns = defineLink({
  apiName: "employerPayrollRuns",
  one: {
    object: objEmployerEntity,
    metadata: {
      apiName: "payrollRuns",
      displayName: "payrollRuns",
      pluralDisplayName: "payrollRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayrollRun,
    metadata: {
      apiName: "employer",
      displayName: "employer",
      pluralDisplayName: "employer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "employerId",
});

export const linkPayrollRunWithholdings = defineLink({
  apiName: "payrollRunWithholdings",
  one: {
    object: objPayrollRun,
    metadata: {
      apiName: "withholdingRecords",
      displayName: "withholdingRecords",
      pluralDisplayName: "withholdingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWithholdingRecord,
    metadata: {
      apiName: "payrollRun",
      displayName: "payrollRun",
      pluralDisplayName: "payrollRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPayrollRunFilings = defineLink({
  apiName: "payrollRunFilings",
  one: {
    object: objPayrollRun,
    metadata: {
      apiName: "statutoryFilings",
      displayName: "statutoryFilings",
      pluralDisplayName: "statutoryFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryFiling,
    metadata: {
      apiName: "payrollRun",
      displayName: "payrollRun",
      pluralDisplayName: "payrollRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkEmployerDisclosures = defineLink({
  apiName: "employerDisclosures",
  one: {
    object: objEmployerEntity,
    metadata: {
      apiName: "governedDisclosures",
      displayName: "governedDisclosures",
      pluralDisplayName: "governedDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernedDisclosure,
    metadata: {
      apiName: "employer",
      displayName: "employer",
      pluralDisplayName: "employer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "employerId",
});

export const linkAuditLedgerEntries = defineLink({
  apiName: "auditLedgerEntries",
  one: {
    object: objPayrollRun,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "payrollRun",
      displayName: "payrollRun",
      pluralDisplayName: "payrollRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const actionComputePayrollRun = defineCreateObjectAction({
  objectType: objPayrollRun,
  apiName: "compute-payroll-run",
  displayName: "Compute Payroll Run",
  description: "Initiates a new payroll run for a given employer and period, computing gross-to-net with all withholdings through the PayrollProcessor-LLM sealed advisor.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    grossTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePayrollRun = defineCreateObjectAction({
  objectType: objPayrollRun,
  apiName: "approve-payroll-run",
  displayName: "Approve Payroll Run",
  description: "Transitions a computed payroll run to approved status after the PayrollGovernor validates all policy gates (tax-withholding-calculation-gate, filing-deadline-gate, source-provenanc",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    grossTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitStatutoryFiling = defineCreateObjectAction({
  objectType: objStatutoryFiling,
  apiName: "submit-statutory-filing",
  displayName: "Submit Statutory Filing",
  description: "Submits a statutory filing to the relevant government authority, gated by the filing-deadline-gate policy to ensure timely submission.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    formType: reqStr(),
    deadline: reqTs(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionServeGovernedDisclosure = defineCreateObjectAction({
  objectType: objGovernedDisclosure,
  apiName: "serve-governed-disclosure",
  displayName: "Serve Governed Disclosure",
  description: "Serves payroll data to the employer as a governed disclosure, ensuring source-provenance-gate validation and confirming no employment or benefits-eligibility decision is made.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    disclosureType: reqStr(),
    servedAt: reqTs(),
    scope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing the event, actor, and source provenance for full traceability.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    sourceProvenance: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
