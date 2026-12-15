import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBodyShellIntake {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDefectFree: {
      displayName: 'IsDefectFree';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shellSerialNumber: {
      displayName: 'ShellSerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stampingPressId: {
      displayName: 'StampingPressId';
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
    vehicleModelCode: {
      displayName: 'VehicleModelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a newly stamped body-in-white shell into the plant production record with serial number, model code, and stamping press assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDefectFree?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shellSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly stampingPressId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleModelCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a newly stamped body-in-white shell into the plant production record with serial number, model code, and stamping press assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBodyShellIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBodyShellIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a newly stamped body-in-white shell into the plant production record with serial number, model code, and stamping press assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefectFree]
 * @param {ActionParam.PrimitiveType<"string">} shellSerialNumber
 * @param {ActionParam.PrimitiveType<"string">} [stampingPressId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleModelCode
 */
export interface registerBodyShellIntake extends ActionDefinition<registerBodyShellIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBodyShellIntake';
    description: 'Registers a newly stamped body-in-white shell into the plant production record with serial number, model code, and stamping press assignment.';
    displayName: 'Register Body Shell Intake';
    modifiedEntities: {
      BodyShellIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBodyShellIntake.ParamsDefinition;
    rid: 'ri.action.register-body-shell-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-body-shell-intake';

    signatures: registerBodyShellIntake.Signatures;
  };
  apiName: 'registerBodyShellIntake';
  type: 'action';
  unsanitizedApiName: 'register-body-shell-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBodyShellIntake: registerBodyShellIntake = {
  apiName: 'registerBodyShellIntake',
  type: 'action',
  unsanitizedApiName: 'register-body-shell-intake',
  osdkMetadata: $osdkMetadata,
};
