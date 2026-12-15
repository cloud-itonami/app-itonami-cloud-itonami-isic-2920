import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPressFormingSimulation {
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
    isSimulationConverged: {
      displayName: 'IsSimulationConverged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pressForceTonnes: {
      displayName: 'PressForceTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    simulationEngine: {
      displayName: 'SimulationEngine';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulationRunAt: {
      displayName: 'SimulationRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    springbackAngleDegrees: {
      displayName: 'SpringbackAngleDegrees';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Launches a CAE robot stamping press-forming simulation for a body panel and captures convergence, springback, and press-force results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSimulationConverged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pressForceTonnes: ActionParam.PrimitiveType<'double'>;

    readonly simulationEngine: ActionParam.PrimitiveType<'string'>;

    readonly simulationRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly springbackAngleDegrees: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches a CAE robot stamping press-forming simulation for a body panel and captures convergence, springback, and press-force results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPressFormingSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPressFormingSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launches a CAE robot stamping press-forming simulation for a body panel and captures convergence, springback, and press-force results.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isSimulationConverged]
 * @param {ActionParam.PrimitiveType<"double">} pressForceTonnes
 * @param {ActionParam.PrimitiveType<"string">} simulationEngine
 * @param {ActionParam.PrimitiveType<"timestamp">} [simulationRunAt]
 * @param {ActionParam.PrimitiveType<"double">} springbackAngleDegrees
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPressFormingSimulation extends ActionDefinition<runPressFormingSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPressFormingSimulation';
    description: 'Launches a CAE robot stamping press-forming simulation for a body panel and captures convergence, springback, and press-force results.';
    displayName: 'Run Press-Forming Simulation';
    modifiedEntities: {
      RobotStampingPressSimulation: {
        created: true;
        modified: false;
      };
    };
    parameters: runPressFormingSimulation.ParamsDefinition;
    rid: 'ri.action.run-press-forming-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-press-forming-simulation';

    signatures: runPressFormingSimulation.Signatures;
  };
  apiName: 'runPressFormingSimulation';
  type: 'action';
  unsanitizedApiName: 'run-press-forming-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPressFormingSimulation: runPressFormingSimulation = {
  apiName: 'runPressFormingSimulation',
  type: 'action',
  unsanitizedApiName: 'run-press-forming-simulation',
  osdkMetadata: $osdkMetadata,
};
