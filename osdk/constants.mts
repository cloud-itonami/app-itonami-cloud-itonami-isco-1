export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-1-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco1managers" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 1 — Managers Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 Major Group 1 (Managers) covering organizational units, management roles, operational cases, evidence artifacts, and governance profiles within the cloud-itonami fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco1-managers-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManagementUnit": "entityId",
  "ManagementRole": "entityId",
  "OperationalCase": "entityId",
  "EvidenceArtifact": "entityId",
  "GovernanceProfile": "entityId",
  "SocialImpactGoal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-case": {
    "objectType": "OperationalCase",
    "primaryKey": "entityId"
  },
  "verify-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "sync-governance-profile": {
    "objectType": "GovernanceProfile",
    "primaryKey": "entityId"
  },
  "deactivate-role": {
    "objectType": "ManagementRole",
    "primaryKey": "entityId"
  },
  "register-impact-goal": {
    "objectType": "SocialImpactGoal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
