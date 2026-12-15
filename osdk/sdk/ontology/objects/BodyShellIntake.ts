import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialCertificationEvidence } from './MaterialCertificationEvidence.js';
import type { EndOfLineQualityScreening } from './EndOfLineQualityScreening.js';
import type { RobotStampingPressSimulation } from './RobotStampingPressSimulation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BodyShellIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isDefectFree'
    | 'shellSerialNumber'
    | 'stampingPressId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleModelCode';

  export interface Links {
    readonly bodyShell: $SingleLinkAccessor<RobotStampingPressSimulation>;
    readonly materialCertifications: MaterialCertificationEvidence.ObjectSet;
    readonly qualityScreenings: EndOfLineQualityScreening.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDefectFree'
     */
    readonly isDefectFree: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShellSerialNumber'
     */
    readonly shellSerialNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StampingPressId'
     */
    readonly stampingPressId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VehicleModelCode'
     */
    readonly vehicleModelCode: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BodyShellIntake, BodyShellIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BodyShellIntake.Props = keyof BodyShellIntake.Props,
  > = $Osdk.Instance<BodyShellIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BodyShellIntake.Props = keyof BodyShellIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BodyShellIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BodyShellIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BodyShellIntake.ObjectSet;
    props: BodyShellIntake.Props;
    linksType: BodyShellIntake.Links;
    strictProps: BodyShellIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BodyShellIntake';
    description: 'A stamped body-in-white shell received at the body-shop plant for downstream welding and quality processing.';
    displayName: 'Body Shell Intake Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bodyShell: $ObjectMetadata.Link<RobotStampingPressSimulation, false>;
      materialCertifications: $ObjectMetadata.Link<MaterialCertificationEvidence, true>;
      qualityScreenings: $ObjectMetadata.Link<EndOfLineQualityScreening, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDefectFree'
       */
      isDefectFree: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShellSerialNumber'
       */
      shellSerialNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StampingPressId'
       */
      stampingPressId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VehicleModelCode'
       */
      vehicleModelCode: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BodyShellIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BodyShellIntake = {
  type: 'object',
  apiName: 'BodyShellIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BodyShellIntake',
  },
} satisfies BodyShellIntake & { internalDoNotUseMetadata: { rid: string } } as BodyShellIntake;
