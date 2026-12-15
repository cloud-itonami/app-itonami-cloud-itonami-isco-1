import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateRole {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roleCode: {
      displayName: 'RoleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roleName: {
      displayName: 'RoleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roleNameJa: {
      displayName: 'RoleNameJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seniorityLevel: {
      displayName: 'SeniorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Sets a ManagementRole to inactive status, preventing new case assignments while preserving historical links.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roleCode: ActionParam.PrimitiveType<'string'>;

    readonly roleName: ActionParam.PrimitiveType<'string'>;

    readonly roleNameJa: ActionParam.PrimitiveType<'string'>;

    readonly seniorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a ManagementRole to inactive status, preventing new case assignments while preserving historical links.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateRole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateRole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a ManagementRole to inactive status, preventing new case assignments while preserving historical links.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} roleCode
 * @param {ActionParam.PrimitiveType<"string">} roleName
 * @param {ActionParam.PrimitiveType<"string">} roleNameJa
 * @param {ActionParam.PrimitiveType<"integer">} [seniorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateRole extends ActionDefinition<deactivateRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateRole';
    description: 'Sets a ManagementRole to inactive status, preventing new case assignments while preserving historical links.';
    displayName: 'Deactivate Role';
    modifiedEntities: {
      ManagementRole: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateRole.ParamsDefinition;
    rid: 'ri.action.deactivate-role';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-role';

    signatures: deactivateRole.Signatures;
  };
  apiName: 'deactivateRole';
  type: 'action';
  unsanitizedApiName: 'deactivate-role';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateRole: deactivateRole = {
  apiName: 'deactivateRole',
  type: 'action',
  unsanitizedApiName: 'deactivate-role',
  osdkMetadata: $osdkMetadata,
};
