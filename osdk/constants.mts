export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-292-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bodyshopbiwmanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2920" as const;
export const ONTOLOGY_DISPLAY_NAME = "Body-in-White Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2920 body-shop operations covering BIW stamping intake, AHSS material-certification verification, end-of-line quality screening, robot press-forming simulation, and Body-in-Whi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/body-shop-biw-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BodyShellIntake": "entityId",
  "MaterialCertificationEvidence": "entityId",
  "EndOfLineQualityScreening": "entityId",
  "RobotStampingPressSimulation": "entityId",
  "BodyInWhiteQualityCertificate": "entityId",
  "StampingGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-body-shell-intake": {
    "objectType": "BodyShellIntake",
    "primaryKey": "entityId"
  },
  "verify-material-certification": {
    "objectType": "MaterialCertificationEvidence",
    "primaryKey": "entityId"
  },
  "execute-quality-screening": {
    "objectType": "EndOfLineQualityScreening",
    "primaryKey": "entityId"
  },
  "run-press-forming-simulation": {
    "objectType": "RobotStampingPressSimulation",
    "primaryKey": "entityId"
  },
  "issue-quality-certificate": {
    "objectType": "BodyInWhiteQualityCertificate",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "StampingGovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
