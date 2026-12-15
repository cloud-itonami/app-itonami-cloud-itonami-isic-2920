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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2920 under ADR-2608130100 and ADR-0093.",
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

export const objBodyShellIntake = defineObject({
  apiName: "BodyShellIntake",
  displayName: "Body Shell Intake Record",
  pluralDisplayName: "Body Shell Intake Records",
  description: "A stamped body-in-white shell received at the body-shop plant for downstream welding and quality processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shellSerialNumber: str(),
    vehicleModelCode: str(),
    intakeTimestamp: ts(),
    stampingPressId: str(),
    isDefectFree: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialCertificationEvidence = defineObject({
  apiName: "MaterialCertificationEvidence",
  displayName: "AHSS Material Certification Evidence",
  pluralDisplayName: "AHSS Material Certification Evidences",
  description: "Per-jurisdiction evidence checklist verifying advanced-high-strength-steel material certification for a body-shop batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    steelGrade: str(),
    certificationIssuedAt: ts(),
    evidenceChecklistComplete: bool(),
    verificationScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndOfLineQualityScreening = defineObject({
  apiName: "EndOfLineQualityScreening",
  displayName: "End-of-Line Quality Screening",
  pluralDisplayName: "End-of-Line Quality Screenings",
  description: "Dimensional and weld-quality defect screening result captured at the end of the body-shop production line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningStationId: str(),
    dimensionalToleranceDeviation: dbl(),
    weldQualityPassRate: dbl(),
    screeningCompletedAt: ts(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotStampingPressSimulation = defineObject({
  apiName: "RobotStampingPressSimulation",
  displayName: "Robot Stamping Press-Forming Simulation",
  pluralDisplayName: "Robot Stamping Press-Forming Simulations",
  description: "CAE simulation run for a robot-driven stamping press forming mission on a body panel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationEngine: str(),
    pressForceTonnes: dbl(),
    springbackAngleDegrees: dbl(),
    simulationRunAt: ts(),
    isSimulationConverged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBodyInWhiteQualityCertificate = defineObject({
  apiName: "BodyInWhiteQualityCertificate",
  displayName: "Body-in-White Quality Certificate",
  pluralDisplayName: "Body-in-White Quality Certificates",
  description: "Final quality certificate issued for a completed body-in-white assembly, attesting to regulatory and plant-standard conformance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    issuingAuthority: str(),
    overallConformanceScore: dbl(),
    isCertificateActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStampingGovernorPolicy = defineObject({
  apiName: "StampingGovernorPolicy",
  displayName: "Stamping Governor Policy",
  pluralDisplayName: "Stamping Governor Policys",
  description: "Governance policy governing stamping-press operations, quality thresholds, and certification requirements for the body-shop plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyVersion: str(),
    maxDefectThreshold: int(),
    minConformanceScore: dbl(),
    policyEffectiveFrom: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBodyShellHasMaterialCertification = defineLink({
  apiName: "bodyShellHasMaterialCertification",
  one: {
    object: objBodyShellIntake,
    metadata: {
      apiName: "materialCertifications",
      displayName: "materialCertifications",
      pluralDisplayName: "materialCertifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialCertificationEvidence,
    metadata: {
      apiName: "bodyShell",
      displayName: "bodyShell",
      pluralDisplayName: "bodyShell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBodyShellHasQualityScreening = defineLink({
  apiName: "bodyShellHasQualityScreening",
  one: {
    object: objBodyShellIntake,
    metadata: {
      apiName: "qualityScreenings",
      displayName: "qualityScreenings",
      pluralDisplayName: "qualityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEndOfLineQualityScreening,
    metadata: {
      apiName: "bodyShell",
      displayName: "bodyShell",
      pluralDisplayName: "bodyShell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityScreeningFeedsCertificate = defineLink({
  apiName: "qualityScreeningFeedsCertificate",
  one: {
    object: objEndOfLineQualityScreening,
    metadata: {
      apiName: "sourceScreenings",
      displayName: "sourceScreenings",
      pluralDisplayName: "sourceScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBodyInWhiteQualityCertificate,
    metadata: {
      apiName: "certificate",
      displayName: "certificate",
      pluralDisplayName: "certificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotSimulationInformsIntake = defineLink({
  apiName: "robotSimulationInformsIntake",
  one: {
    object: objRobotStampingPressSimulation,
    metadata: {
      apiName: "simulations",
      displayName: "simulations",
      pluralDisplayName: "simulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBodyShellIntake,
    metadata: {
      apiName: "bodyShell",
      displayName: "bodyShell",
      pluralDisplayName: "bodyShell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsCertificate = defineLink({
  apiName: "governorPolicyGovernsCertificate",
  one: {
    object: objStampingGovernorPolicy,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBodyInWhiteQualityCertificate,
    metadata: {
      apiName: "certificateRef5",
      displayName: "certificateRef5",
      pluralDisplayName: "certificateRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBodyShellIntake = defineCreateObjectAction({
  objectType: objBodyShellIntake,
  apiName: "register-body-shell-intake",
  displayName: "Register Body Shell Intake",
  description: "Registers a newly stamped body-in-white shell into the plant production record with serial number, model code, and stamping press assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shellSerialNumber: reqStr(),
    vehicleModelCode: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMaterialCertification = defineCreateObjectAction({
  objectType: objMaterialCertificationEvidence,
  apiName: "verify-material-certification",
  displayName: "Verify Material Certification",
  description: "Runs the per-jurisdiction evidence-checklist verification against an AHSS material certification record and updates the verification score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    steelGrade: reqStr(),
    certificationIssuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteQualityScreening = defineCreateObjectAction({
  objectType: objEndOfLineQualityScreening,
  apiName: "execute-quality-screening",
  displayName: "Execute End-of-Line Quality Screening",
  description: "Triggers dimensional and weld-quality screening at the end-of-line station and records defect counts and tolerance deviations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningStationId: reqStr(),
    dimensionalToleranceDeviation: reqDbl(),
    weldQualityPassRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPressFormingSimulation = defineCreateObjectAction({
  objectType: objRobotStampingPressSimulation,
  apiName: "run-press-forming-simulation",
  displayName: "Run Press-Forming Simulation",
  description: "Launches a CAE robot stamping press-forming simulation for a body panel and captures convergence, springback, and press-force results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationEngine: reqStr(),
    pressForceTonnes: reqDbl(),
    springbackAngleDegrees: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueQualityCertificate = defineCreateObjectAction({
  objectType: objBodyInWhiteQualityCertificate,
  apiName: "issue-quality-certificate",
  displayName: "Issue Body-in-White Quality Certificate",
  description: "Evaluates all linked quality screenings and material certifications against the active governor policy, then issues or rejects the Body-in-White Quality Certificate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedAt: reqTs(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objStampingGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Stamping Governor Policy",
  description: "Amends defect thresholds, conformance minimums, or jurisdiction requirements in the active stamping governance policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyVersion: reqStr(),
    maxDefectThreshold: reqInt(),
    minConformanceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
