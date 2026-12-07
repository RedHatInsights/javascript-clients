import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500, ProblemsProblem503, WorkspacesWorkspaceListResponse } from '../types';


export type WorkspacesListParams = {
  /**
  *
  * @type { number }
  * @memberof WorkspacesListApi
  */
  limit?: number,
  /**
  * Offset for offset-based pagination.
  * @type { number }
  * @memberof WorkspacesListApi
  */
  offset?: number,
  /**
  * Filter by workspace type. Supports comma-separated values (e.g. type=standard,ungrouped-hosts). Defaults to all when not supplied. Case-insensitive.
  * @type { string }
  * @memberof WorkspacesListApi
  */
  type?: string,
  /**
  * Filter by workspace name. Case-insensitive substring match by default; use * for glob patterns (e.g. foo*).
  * @type { string }
  * @memberof WorkspacesListApi
  */
  name?: string,
  /**
  * Filter workspaces by parent workspace UUID. Returns only direct children of the specified workspace. Useful for lazy-loading a nested tree structure.
  * @type { string }
  * @memberof WorkspacesListApi
  */
  parentId?: string,
  /**
  * Filter workspaces by one or more comma-separated UUIDs. Defaults to type=standard unless type is explicitly specified.
  * @type { Array<string> }
  * @memberof WorkspacesListApi
  */
  ids?: Array<string>,
  /**
  * Sort by specified field(s), prefix with \'-\' for descending order. Allowed fields: name, created, modified, type.
  * @type { string }
  * @memberof WorkspacesListApi
  */
  orderBy?: string,
  /**
  * When true, list responses include ancestor workspaces for tree navigation and fallback workspaces (root, default, ungrouped) when the user has no explicit access. When false (default), only workspaces with explicit Inventory permission are returned.
  * @type { boolean }
  * @memberof WorkspacesListApi
  */
  withAncestry?: boolean,
  options?: AxiosRequestConfig
}

export type WorkspacesListReturnType = WorkspacesWorkspaceListResponse;

const isWorkspacesListObjectParams = (params: [WorkspacesListParams] | unknown[]): params is [WorkspacesListParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* List workspaces in a tenant. Uses offset pagination (`limit`, `offset`). Max limit 3000.
* @summary List workspaces in a tenant
* @param {WorkspacesListParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const workspacesListParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([WorkspacesListParams] | [number?, number?, string?, string?, string?, Array<string>?, string?, boolean?, AxiosRequestConfig?])) => {
    const params = isWorkspacesListObjectParams(config) ? config[0] : ['limit', 'offset', 'type', 'name', 'parentId', 'ids', 'orderBy', 'withAncestry', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as WorkspacesListParams;
    const { limit, offset, type, name, parentId, ids, orderBy, withAncestry, options = {} } = params;
    const localVarPath = `/workspaces/`;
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

    if (type !== undefined) {
        localVarQueryParameter['type'] = type;
    }

    if (name !== undefined) {
        localVarQueryParameter['name'] = name;
    }

    if (parentId !== undefined) {
        localVarQueryParameter['parent_id'] = parentId;
    }

    if (ids) {
        localVarQueryParameter['ids'] = ids.join(COLLECTION_FORMATS.csv);
    }

    if (orderBy !== undefined) {
        localVarQueryParameter['order_by'] = orderBy;
    }

    if (withAncestry !== undefined) {
        localVarQueryParameter['with_ancestry'] = withAncestry;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<WorkspacesListReturnType>(Promise.resolve(args));
}

export default workspacesListParamCreator;
