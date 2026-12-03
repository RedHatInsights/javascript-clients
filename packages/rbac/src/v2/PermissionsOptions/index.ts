import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { PermissionsPermissionOptionsResponse, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500 } from '../types';


export type PermissionsOptionsParams = {
  /**
  * The field to return distinct values for. One of: application, resource_type, operation, permission.
  * @type { PermissionsOptionsFieldEnum }
  * @memberof PermissionsOptionsApi
  */
  field: PermissionsOptionsFieldEnum,
  /**
  *
  * @type { number }
  * @memberof PermissionsOptionsApi
  */
  limit?: number,
  /**
  * Offset for offset-based pagination.
  * @type { number }
  * @memberof PermissionsOptionsApi
  */
  offset?: number,
  /**
  * Filter by application name. You may use a comma-separated list to filter on multiple applications.
  * @type { string }
  * @memberof PermissionsOptionsApi
  */
  application?: string,
  /**
  * Filter by resource type. You may use a comma-separated list to filter on multiple resource types.
  * @type { string }
  * @memberof PermissionsOptionsApi
  */
  resourceType?: string,
  /**
  * Filter by operation. You may use a comma-separated list to filter on multiple operations.
  * @type { string }
  * @memberof PermissionsOptionsApi
  */
  operation?: string,
  /**
  * When true, exclude wildcard/global permission options.
  * @type { boolean }
  * @memberof PermissionsOptionsApi
  */
  excludeGlobals?: boolean,
  /**
  * Exclude permissions already assigned to the given role(s). Comma-separated list of role UUIDs.
  * @type { string }
  * @memberof PermissionsOptionsApi
  */
  excludeRoles?: string,
  /**
  * When true, only return options for applications allowed for role creation.
  * @type { boolean }
  * @memberof PermissionsOptionsApi
  */
  allowedOnly?: boolean,
  options?: AxiosRequestConfig
}
/**
  * @export
  * @enum {string}
  */
export const PermissionsOptionsFieldEnum = {
    Application: 'application',
    ResourceType: 'resource_type',
    Operation: 'operation',
    Permission: 'permission'
} as const;
export type PermissionsOptionsFieldEnum = typeof PermissionsOptionsFieldEnum[keyof typeof PermissionsOptionsFieldEnum];

export type PermissionsOptionsReturnType = PermissionsPermissionOptionsResponse;

const isPermissionsOptionsObjectParams = (params: [PermissionsOptionsParams] | unknown[]): params is [PermissionsOptionsParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'field')
  }
  return false
}
/**
* List distinct values for a single permission field, used to populate filter options (e.g. Application, Resource type, Operation) in the UI.
* @param {PermissionsOptionsParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const permissionsOptionsParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([PermissionsOptionsParams] | [PermissionsOptionsFieldEnum, number?, number?, string?, string?, string?, boolean?, string?, boolean?, AxiosRequestConfig?])) => {
    const params = isPermissionsOptionsObjectParams(config) ? config[0] : ['field', 'limit', 'offset', 'application', 'resourceType', 'operation', 'excludeGlobals', 'excludeRoles', 'allowedOnly', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as PermissionsOptionsParams;
    const { field, limit, offset, application, resourceType, operation, excludeGlobals, excludeRoles, allowedOnly, options = {} } = params;
    const localVarPath = `/permissions/options/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (limit !== undefined) {
        localVarQueryParameter['limit'] = limit;
    }

    if (offset !== undefined) {
        localVarQueryParameter['offset'] = offset;
    }

    if (field !== undefined) {
        localVarQueryParameter['field'] = field;
    }

    if (application !== undefined) {
        localVarQueryParameter['application'] = application;
    }

    if (resourceType !== undefined) {
        localVarQueryParameter['resource_type'] = resourceType;
    }

    if (operation !== undefined) {
        localVarQueryParameter['operation'] = operation;
    }

    if (excludeGlobals !== undefined) {
        localVarQueryParameter['exclude_globals'] = excludeGlobals;
    }

    if (excludeRoles !== undefined) {
        localVarQueryParameter['exclude_roles'] = excludeRoles;
    }

    if (allowedOnly !== undefined) {
        localVarQueryParameter['allowed_only'] = allowedOnly;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<PermissionsOptionsReturnType>(Promise.resolve(args));
}

export default permissionsOptionsParamCreator;
