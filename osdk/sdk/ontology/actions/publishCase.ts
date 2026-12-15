import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseSlug: {
      displayName: 'CaseSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseTitle: {
      displayName: 'CaseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domain: {
      displayName: 'Domain';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Transitions an OperationalCase from draft or review status to published, making it available in the ISCO taxonomy console.
   */
  export interface Params {
    readonly caseSlug: ActionParam.PrimitiveType<'string'>;

    readonly caseTitle: ActionParam.PrimitiveType<'string'>;

    readonly complexityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domain: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an OperationalCase from draft or review status to published, making it available in the ISCO taxonomy console.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an OperationalCase from draft or review status to published, making it available in the ISCO taxonomy console.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseSlug
 * @param {ActionParam.PrimitiveType<"string">} caseTitle
 * @param {ActionParam.PrimitiveType<"double">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domain
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCase extends ActionDefinition<publishCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCase';
    description: 'Transitions an OperationalCase from draft or review status to published, making it available in the ISCO taxonomy console.';
    displayName: 'Publish Case';
    modifiedEntities: {
      OperationalCase: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCase.ParamsDefinition;
    rid: 'ri.action.publish-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-case';

    signatures: publishCase.Signatures;
  };
  apiName: 'publishCase';
  type: 'action';
  unsanitizedApiName: 'publish-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCase: publishCase = {
  apiName: 'publishCase',
  type: 'action',
  unsanitizedApiName: 'publish-case',
  osdkMetadata: $osdkMetadata,
};
