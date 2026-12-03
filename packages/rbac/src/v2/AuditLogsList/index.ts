import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { AuditLogAction, AuditLogResourceType, AuditLogsList200Response, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500 } from '../types';


export type AuditLogsListParams = {
  /**
  *
  * @type { number }
  * @memberof AuditLogsListApi
  */
  limit?: number,
  /**
  * Cursor for cursor-based pagination.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  cursor?: string,
  /**
  * Filter by principal username. Case-insensitive substring match by default; use * for glob patterns (e.g. jd*).
  * @type { string }
  * @memberof AuditLogsListApi
  */
  principalUsername?: string,
  /**
  * Filter by the type of resource the action was performed on.
  * @type { AuditLogResourceType }
  * @memberof AuditLogsListApi
  */
  resourceType?: AuditLogResourceType,
  /**
  * Filter by the UUID of the resource the action was performed on.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  resourceId?: string,
  /**
  * Filter by the action that was performed.
  * @type { AuditLogAction }
  * @memberof AuditLogsListApi
  */
  action?: AuditLogAction,
  /**
  * Only return entries created at or after this ISO 8601 timestamp.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  createdAfter?: string,
  /**
  * Only return entries created at or before this ISO 8601 timestamp.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  createdBefore?: string,
  /**
  * Control which fields are included in the response to optimize payload size.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  fields?: string,
  /**
  * Sort by specified field, prefix with \'-\' for descending order. Allowed fields: created.
  * @type { string }
  * @memberof AuditLogsListApi
  */
  orderBy?: string,
  options?: AxiosRequestConfig
}

export type AuditLogsListReturnType = AuditLogsList200Response;

const isAuditLogsListObjectParams = (params: [AuditLogsListParams] | unknown[]): params is [AuditLogsListParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* List the audit log entries for a tenant
* @summary List the audit log entries for a tenant
* @param {AuditLogsListParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const auditLogsListParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([AuditLogsListParams] | [number?, string?, string?, AuditLogResourceType?, string?, AuditLogAction?, string?, string?, string?, string?, AxiosRequestConfig?])) => {
    const params = isAuditLogsListObjectParams(config) ? config[0] : ['limit', 'cursor', 'principalUsername', 'resourceType', 'resourceId', 'action', 'createdAfter', 'createdBefore', 'fields', 'orderBy', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as AuditLogsListParams;
    const { limit, cursor, principalUsername, resourceType, resourceId, action, createdAfter, createdBefore, fields, orderBy, options = {} } = params;
    const localVarPath = `/auditlogs/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (limit !== undefined) {
        localVarQueryParameter['limit'] = limit;
    }

    if (cursor !== undefined) {
        localVarQueryParameter['cursor'] = cursor;
    }

    if (principalUsername !== undefined) {
        localVarQueryParameter['principal_username'] = principalUsername;
    }

    if (resourceType !== undefined) {
        localVarQueryParameter['resource_type'] = resourceType;
    }

    if (resourceId !== undefined) {
        localVarQueryParameter['resource_id'] = resourceId;
    }

    if (action !== undefined) {
        localVarQueryParameter['action'] = action;
    }

    if (createdAfter !== undefined) {
        localVarQueryParameter['created_after'] = (createdAfter as any instanceof Date) ?
            (createdAfter as any).toISOString() :
            createdAfter;
    }

    if (createdBefore !== undefined) {
        localVarQueryParameter['created_before'] = (createdBefore as any instanceof Date) ?
            (createdBefore as any).toISOString() :
            createdBefore;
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

    return sendRequest<AuditLogsListReturnType>(Promise.resolve(args));
}

export default auditLogsListParamCreator;
