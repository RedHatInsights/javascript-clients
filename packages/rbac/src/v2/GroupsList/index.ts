import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { GroupScope, GroupsGroupListResponse, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500, RoleDiscriminator } from '../types';


export type GroupsListParams = {
  /**
  * Filter by name (substring or glob with *)
  * @type { string }
  * @memberof GroupsListApi
  */
  name?: string,
  /**
  * Filter by group UUIDs
  * @type { Array<string> }
  * @memberof GroupsListApi
  */
  uuid?: Array<string>,
  /**
  * Filter groups that contain this username as a member. Matches user principals only, not service accounts.
  * @type { string }
  * @memberof GroupsListApi
  */
  username?: string,
  /**
  * Exclude groups that contain this username. Matches user principals only, not service accounts. Mutually exclusive with username.
  * @type { string }
  * @memberof GroupsListApi
  */
  excludeUsername?: string,
  /**
  * Filter groups by comma-separated role names (maximum 50). Use role_discriminator to control match logic.
  * @type { string }
  * @memberof GroupsListApi
  */
  roleNames?: string,
  /**
  * Controls how role_names are matched: \'any\' returns groups with at least one matching role; \'all\' requires every role. Only used with role_names.
  * @type { RoleDiscriminator }
  * @memberof GroupsListApi
  */
  roleDiscriminator?: RoleDiscriminator,
  /**
  * Filter groups by comma-separated principal usernames (maximum 50). Returns groups that contain ALL specified principals. Matches user principals only, not service accounts.
  * @type { string }
  * @memberof GroupsListApi
  */
  principals?: string,
  /**
  * Scope filter: \'org_id\' (default) returns all groups in the organization; \'principal\' returns only groups the calling user belongs to. Matches user principals only, not service accounts.
  * @type { GroupScope }
  * @memberof GroupsListApi
  */
  scope?: GroupScope,
  /**
  * Filter by system group flag
  * @type { boolean }
  * @memberof GroupsListApi
  */
  system?: boolean,
  /**
  * Filter by platform default group flag
  * @type { boolean }
  * @memberof GroupsListApi
  */
  platformDefault?: boolean,
  /**
  * Filter by admin default group flag
  * @type { boolean }
  * @memberof GroupsListApi
  */
  adminDefault?: boolean,
  /**
  * Order by field (prefix - for descending). Allowed: name, modified, principal_count, role_count
  * @type { string }
  * @memberof GroupsListApi
  */
  orderBy?: string,
  /**
  *
  * @type { number }
  * @memberof GroupsListApi
  */
  limit?: number,
  /**
  *
  * @type { number }
  * @memberof GroupsListApi
  */
  offset?: number,
  options?: AxiosRequestConfig
}

export type GroupsListReturnType = GroupsGroupListResponse;

const isGroupsListObjectParams = (params: [GroupsListParams] | unknown[]): params is [GroupsListParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* List groups. Supports filtering by name, role membership, principal membership, and group flags. Use scope=principal to return only groups the calling user belongs to.
* @summary List groups
* @param {GroupsListParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const groupsListParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([GroupsListParams] | [string?, Array<string>?, string?, string?, string?, RoleDiscriminator?, string?, GroupScope?, boolean?, boolean?, boolean?, string?, number?, number?, AxiosRequestConfig?])) => {
    const params = isGroupsListObjectParams(config) ? config[0] : ['name', 'uuid', 'username', 'excludeUsername', 'roleNames', 'roleDiscriminator', 'principals', 'scope', 'system', 'platformDefault', 'adminDefault', 'orderBy', 'limit', 'offset', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as GroupsListParams;
    const { name, uuid, username, excludeUsername, roleNames, roleDiscriminator, principals, scope, system, platformDefault, adminDefault, orderBy, limit, offset, options = {} } = params;
    const localVarPath = `/groups/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (name !== undefined) {
        localVarQueryParameter['name'] = name;
    }

    if (uuid) {
        localVarQueryParameter['uuid'] = uuid.join(COLLECTION_FORMATS.csv);
    }

    if (username !== undefined) {
        localVarQueryParameter['username'] = username;
    }

    if (excludeUsername !== undefined) {
        localVarQueryParameter['exclude_username'] = excludeUsername;
    }

    if (roleNames !== undefined) {
        localVarQueryParameter['role_names'] = roleNames;
    }

    if (roleDiscriminator !== undefined) {
        localVarQueryParameter['role_discriminator'] = roleDiscriminator;
    }

    if (principals !== undefined) {
        localVarQueryParameter['principals'] = principals;
    }

    if (scope !== undefined) {
        localVarQueryParameter['scope'] = scope;
    }

    if (system !== undefined) {
        localVarQueryParameter['system'] = system;
    }

    if (platformDefault !== undefined) {
        localVarQueryParameter['platform_default'] = platformDefault;
    }

    if (adminDefault !== undefined) {
        localVarQueryParameter['admin_default'] = adminDefault;
    }

    if (orderBy !== undefined) {
        localVarQueryParameter['order_by'] = orderBy;
    }

    if (limit !== undefined) {
        localVarQueryParameter['limit'] = limit;
    }

    if (offset !== undefined) {
        localVarQueryParameter['offset'] = offset;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<GroupsListReturnType>(Promise.resolve(args));
}

export default groupsListParamCreator;
