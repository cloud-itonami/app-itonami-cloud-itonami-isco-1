import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerImpactGoal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    goalCode: {
      displayName: 'GoalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    goalName: {
      displayName: 'GoalName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetMetric: {
      displayName: 'TargetMetric';
      multiplicity: false;
      nullable: true;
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
   * Creates or updates a SocialImpactGoal record with target metrics and links it to the relevant ManagementUnit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goalCode: ActionParam.PrimitiveType<'string'>;

    readonly goalName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetMetric?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a SocialImpactGoal record with target metrics and links it to the relevant ManagementUnit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerImpactGoal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerImpactGoal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a SocialImpactGoal record with target metrics and links it to the relevant ManagementUnit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} goalCode
 * @param {ActionParam.PrimitiveType<"string">} goalName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [targetMetric]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerImpactGoal extends ActionDefinition<registerImpactGoal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerImpactGoal';
    description: 'Creates or updates a SocialImpactGoal record with target metrics and links it to the relevant ManagementUnit.';
    displayName: 'Register Impact Goal';
    modifiedEntities: {
      SocialImpactGoal: {
        created: true;
        modified: false;
      };
    };
    parameters: registerImpactGoal.ParamsDefinition;
    rid: 'ri.action.register-impact-goal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-impact-goal';

    signatures: registerImpactGoal.Signatures;
  };
  apiName: 'registerImpactGoal';
  type: 'action';
  unsanitizedApiName: 'register-impact-goal';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerImpactGoal: registerImpactGoal = {
  apiName: 'registerImpactGoal',
  type: 'action',
  unsanitizedApiName: 'register-impact-goal',
  osdkMetadata: $osdkMetadata,
};
