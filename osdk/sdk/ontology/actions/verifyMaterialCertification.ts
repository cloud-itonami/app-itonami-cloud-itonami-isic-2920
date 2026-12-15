import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMaterialCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationIssuedAt: {
      displayName: 'CertificationIssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceChecklistComplete: {
      displayName: 'EvidenceChecklistComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    steelGrade: {
      displayName: 'SteelGrade';
      multiplicity: false;
      nullable: false;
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
    verificationScore: {
      displayName: 'VerificationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Runs the per-jurisdiction evidence-checklist verification against an AHSS material certification record and updates the verification score.
   */
  export interface Params {
    readonly certificationIssuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceChecklistComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly steelGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the per-jurisdiction evidence-checklist verification against an AHSS material certification record and updates the verification score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMaterialCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMaterialCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the per-jurisdiction evidence-checklist verification against an AHSS material certification record and updates the verification score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationIssuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceChecklistComplete]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} steelGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [verificationScore]
 */
export interface verifyMaterialCertification extends ActionDefinition<verifyMaterialCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMaterialCertification';
    description: 'Runs the per-jurisdiction evidence-checklist verification against an AHSS material certification record and updates the verification score.';
    displayName: 'Verify Material Certification';
    modifiedEntities: {
      MaterialCertificationEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMaterialCertification.ParamsDefinition;
    rid: 'ri.action.verify-material-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-material-certification';

    signatures: verifyMaterialCertification.Signatures;
  };
  apiName: 'verifyMaterialCertification';
  type: 'action';
  unsanitizedApiName: 'verify-material-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMaterialCertification: verifyMaterialCertification = {
  apiName: 'verifyMaterialCertification',
  type: 'action',
  unsanitizedApiName: 'verify-material-certification',
  osdkMetadata: $osdkMetadata,
};
