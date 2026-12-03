import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { PermissionsPermissionListResponse, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500 } from '../types';


export type PermissionsListParams = {
  /**
  *
  * @type { number }
  * @memberof PermissionsListApi
  */
  limit?: number,
  /**
  * Offset for offset-based pagination.
  * @type { number }
  * @memberof PermissionsListApi
  */
  offset?: number,
  /**
  * Filter by application name. Exact match by default. You may also use a comma-separated list to match on multiple applications.
  * @type { string }
  * @memberof PermissionsListApi
  */
  application?: string,
  /**
  * Filter permissions by the resource type (e.g. \'tenant\', \'workspace\'). When omitted, returns permissions from all types. You may also use a comma-separated list to match on multiple resource_types.
  * @type { string }
  * @memberof PermissionsListApi
  */
  resourceType?: string,
  /**
  * Filter by operation (e.g. \'read\', \'create\', \'delete\', \'update\'). You may also use a comma-separated list to match on multiple operation types. Equivalent to `verb` in the v1 API.
  * @type { string }
  * @memberof PermissionsListApi
  */
  operation?: string,
  /**
  * Filter by full permission string. Partial/contains match (e.g. \'workspace\' matches \'rbac:workspace:read\'), Only a single value is supported.
  * @type { string }
  * @memberof PermissionsListApi
  */
  permission?: string,
  /**
  * When true, exclude wildcard/global permissions (where application, resource_type, or operation is \'*\') from the results.
  * @type { boolean }
  * @memberof PermissionsListApi
  */
  excludeGlobals?: boolean,
  /**
  * Exclude permissions already assigned to the given role(s). Comma-separated list of role UUIDs.
  * @type { string }
  * @memberof PermissionsListApi
  */
  excludeRoles?: string,
  /**
  * When true, only return permissions belonging to applications allowed for role creation.
  * @type { boolean }
  * @memberof PermissionsListApi
  */
  allowedOnly?: boolean,
  /**
  * Control which fields are included in the response.
  * @type { string }
  * @memberof PermissionsListApi
  */
  fields?: string,
  /**
  * Sort by specified field(s), prefix with \'-\' for descending order. Allowed fields: application, resource_type, operation, permission.
  * @type { string }
  * @memberof PermissionsListApi
  */
  orderBy?: string,
  options?: AxiosRequestConfig
}

export type PermissionsListReturnType = PermissionsPermissionListResponse;

const isPermissionsListObjectParams = (params: [PermissionsListParams] | unknown[]): params is [PermissionsListParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* List the permissions for a tenant
* @summary List the permissions for a tenant
* @param {PermissionsListParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const permissionsListParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([PermissionsListParams] | [number?, number?, string?, string?, string?, string?, boolean?, string?, boolean?, string?, string?, AxiosRequestConfig?])) => {
    const params = isPermissionsListObjectParams(config) ? config[0] : ['limit', 'offset', 'application', 'resourceType', 'operation', 'permission', 'excludeGlobals', 'excludeRoles', 'allowedOnly', 'fields', 'orderBy', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as PermissionsListParams;
    const { limit, offset, application, resourceType, operation, permission, excludeGlobals, excludeRoles, allowedOnly, fields, orderBy, options = {} } = params;
    const localVarPath = `/permissions/`;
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

    if (application !== undefined) {
        localVarQueryParameter['application'] = application;
    }

    if (resourceType !== undefined) {
        localVarQueryParameter['resource_type'] = resourceType;
    }

    if (operation !== undefined) {
        localVarQueryParameter['operation'] = operation;
    }

    if (permission !== undefined) {
        localVarQueryParameter['permission'] = permission;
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

    if (fields !== undefined) {
        localVarQueryParameter['fields'] = fields;
    }

    if (orderBy !== undefined) {
        localVarQueryParameter['order_by'] = orderBy;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<PermissionsListReturnType>(Promise.resolve(args));
}

export default permissionsListParamCreator;
