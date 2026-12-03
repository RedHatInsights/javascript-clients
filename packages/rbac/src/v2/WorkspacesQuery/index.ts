import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500, ProblemsProblem503, WorkspacesWorkspaceListResponse, WorkspacesWorkspaceQueryRequest } from '../types';


export type WorkspacesQueryParams = {
  /**
  *
  * @type { WorkspacesWorkspaceQueryRequest }
  * @memberof WorkspacesQueryApi
  */
  workspacesWorkspaceQueryRequest: WorkspacesWorkspaceQueryRequest,
  /**
  *
  * @type { number }
  * @memberof WorkspacesQueryApi
  */
  limit?: number,
  /**
  * Offset for offset-based pagination.
  * @type { number }
  * @memberof WorkspacesQueryApi
  */
  offset?: number,
  /**
  * Sort by specified field(s), prefix with \'-\' for descending order. Allowed fields: name, created, modified, type.
  * @type { string }
  * @memberof WorkspacesQueryApi
  */
  orderBy?: string,
  options?: AxiosRequestConfig
}

export type WorkspacesQueryReturnType = WorkspacesWorkspaceListResponse;

const isWorkspacesQueryObjectParams = (params: [WorkspacesQueryParams] | unknown[]): params is [WorkspacesQueryParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'workspacesWorkspaceQueryRequest')
  }
  return false
}
/**
* Query workspaces by a list of IDs. Uses offset pagination (`limit`, `offset` in query string). Max limit 3000.
* @summary Query workspaces by a list of IDs
* @param {WorkspacesQueryParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const workspacesQueryParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([WorkspacesQueryParams] | [WorkspacesWorkspaceQueryRequest, number?, number?, string?, AxiosRequestConfig?])) => {
    const params = isWorkspacesQueryObjectParams(config) ? config[0] : ['workspacesWorkspaceQueryRequest', 'limit', 'offset', 'orderBy', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as WorkspacesQueryParams;
    const { workspacesWorkspaceQueryRequest, limit, offset, orderBy, options = {} } = params;
    const localVarPath = `/workspaces/query/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'POST' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (limit !== undefined) {
        localVarQueryParameter['limit'] = limit;
    }

    if (offset !== undefined) {
        localVarQueryParameter['offset'] = offset;
    }

    if (orderBy !== undefined) {
        localVarQueryParameter['order_by'] = orderBy;
    }



    localVarHeaderParameter['Content-Type'] = 'application/json';

    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
        serializeData: workspacesWorkspaceQueryRequest,
    };

    return sendRequest<WorkspacesQueryReturnType>(Promise.resolve(args));
}

export default workspacesQueryParamCreator;
