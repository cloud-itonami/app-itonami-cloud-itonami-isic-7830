export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7830" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-783-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.payrollprocessingadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7830" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed Payroll Processing & Administration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 7830 payroll processing and administration-as-a-service, covering payroll runs, statutory filings, withholding calculations, and governed disclosure between the employer and th" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/payroll-processing-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PayrollRun": "runId",
  "EmployerEntity": "employerId",
  "WithholdingRecord": "withholdingId",
  "StatutoryFiling": "filingId",
  "AuditLedgerEntry": "entryId",
  "GovernedDisclosure": "disclosureId"
} as const;
export const ACTION_BINDINGS = {
  "compute-payroll-run": {
    "objectType": "PayrollRun",
    "primaryKey": "runId"
  },
  "approve-payroll-run": {
    "objectType": "PayrollRun",
    "primaryKey": "runId"
  },
  "submit-statutory-filing": {
    "objectType": "StatutoryFiling",
    "primaryKey": "filingId"
  },
  "serve-governed-disclosure": {
    "objectType": "GovernedDisclosure",
    "primaryKey": "disclosureId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
