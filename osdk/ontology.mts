import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objManagementUnit = defineObject({
  apiName: "ManagementUnit",
  displayName: "Management Unit",
  pluralDisplayName: "Management Units",
  description: "An organizational unit within the ISCO Major 1 taxonomy that groups related management functions and responsibilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitCode: str(),
    unitName: str(),
    description: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManagementRole = defineObject({
  apiName: "ManagementRole",
  displayName: "Management Role",
  pluralDisplayName: "Management Roles",
  description: "A specific management role definition within ISCO Major 1, mapping to a sub-major group occupation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleCode: str(),
    roleName: str(),
    roleNameJa: str(),
    seniorityLevel: int(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationalCase = defineObject({
  apiName: "OperationalCase",
  displayName: "Operational Case",
  pluralDisplayName: "Operational Cases",
  description: "A concrete management scenario or case study used for training, evidence collection, or process validation within the ISCO taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseSlug: str(),
    caseTitle: str(),
    domain: str(),
    status: str(),
    complexityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A verifiable artifact (script, log, report) that substantiates a management case or role competency claim.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    sourcePath: str(),
    checksum: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceProfile = defineObject({
  apiName: "GovernanceProfile",
  displayName: "Governance Profile",
  pluralDisplayName: "Governance Profiles",
  description: "A Hermes bot profile configuration that governs automated evidence collection and compliance monitoring for ISCO cases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileSlug: str(),
    sourceCommit: str(),
    cronSchedule: str(),
    roboticsEnabled: bool(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialImpactGoal = defineObject({
  apiName: "SocialImpactGoal",
  displayName: "Social Impact Goal",
  pluralDisplayName: "Social Impact Goals",
  description: "A declared social impact objective (fair hiring, skills mobility, local jobs) associated with the ISCO taxonomy app.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    goalCode: str(),
    goalName: str(),
    description: str(),
    targetMetric: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitContainsRole = defineLink({
  apiName: "unitContainsRole",
  one: {
    object: objManagementUnit,
    metadata: {
      apiName: "roles",
      displayName: "roles",
      pluralDisplayName: "roles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagementRole,
    metadata: {
      apiName: "parentUnit",
      displayName: "parentUnit",
      pluralDisplayName: "parentUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoleAssignedToCase = defineLink({
  apiName: "roleAssignedToCase",
  one: {
    object: objManagementRole,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalCase,
    metadata: {
      apiName: "assignedRole",
      displayName: "assignedRole",
      pluralDisplayName: "assignedRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasEvidence = defineLink({
  apiName: "caseHasEvidence",
  one: {
    object: objOperationalCase,
    metadata: {
      apiName: "evidenceItems",
      displayName: "evidenceItems",
      pluralDisplayName: "evidenceItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileMonitorsCase = defineLink({
  apiName: "profileMonitorsCase",
  one: {
    object: objGovernanceProfile,
    metadata: {
      apiName: "monitoredCases",
      displayName: "monitoredCases",
      pluralDisplayName: "monitoredCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalCase,
    metadata: {
      apiName: "governingProfile",
      displayName: "governingProfile",
      pluralDisplayName: "governingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitPursuesGoal = defineLink({
  apiName: "unitPursuesGoal",
  one: {
    object: objManagementUnit,
    metadata: {
      apiName: "impactGoals",
      displayName: "impactGoals",
      pluralDisplayName: "impactGoals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialImpactGoal,
    metadata: {
      apiName: "supportingUnit",
      displayName: "supportingUnit",
      pluralDisplayName: "supportingUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishCase = defineCreateObjectAction({
  objectType: objOperationalCase,
  apiName: "publish-case",
  displayName: "Publish Case",
  description: "Transitions an OperationalCase from draft or review status to published, making it available in the ISCO taxonomy console.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseSlug: reqStr(),
    caseTitle: reqStr(),
    domain: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEvidence = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "verify-evidence",
  displayName: "Verify Evidence",
  description: "Marks an EvidenceArtifact as verified after checksum validation and content review, recording the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    sourcePath: reqStr(),
    checksum: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncGovernanceProfile = defineCreateObjectAction({
  objectType: objGovernanceProfile,
  apiName: "sync-governance-profile",
  displayName: "Sync Governance Profile",
  description: "Pulls the latest Hermes profile configuration from the source repository commit and updates the local governance record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileSlug: reqStr(),
    sourceCommit: reqStr(),
    cronSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRole = defineCreateObjectAction({
  objectType: objManagementRole,
  apiName: "deactivate-role",
  displayName: "Deactivate Role",
  description: "Sets a ManagementRole to inactive status, preventing new case assignments while preserving historical links.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleCode: reqStr(),
    roleName: reqStr(),
    roleNameJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterImpactGoal = defineCreateObjectAction({
  objectType: objSocialImpactGoal,
  apiName: "register-impact-goal",
  displayName: "Register Impact Goal",
  description: "Creates or updates a SocialImpactGoal record with target metrics and links it to the relevant ManagementUnit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    goalCode: reqStr(),
    goalName: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
