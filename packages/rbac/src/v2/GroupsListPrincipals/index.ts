import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { GroupsPrincipalListResponse, PrincipalTypeFilter, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem404, ProblemsProblem500 } from '../types';


export type GroupsListPrincipalsParams = {
  /**
  *
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  uuid: string,
  /**
  * Filter by principal type: \'user\' (default), \'service-account\', or \'all\'. When \'all\', returns both users and service accounts in a unified list.
  * @type { PrincipalTypeFilter }
  * @memberof GroupsListPrincipalsApi
  */
  principalType?: PrincipalTypeFilter,
  /**
  * Filter by username (substring match). Applies to user principals.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  username?: string,
  /**
  * Filter by principal username (case-insensitive substring match). Applies to both user and service-account principals.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  principalUsername?: string,
  /**
  * Accepted for API compatibility. This endpoint does not enrich user principals from external identity services, so this flag has no effect.
  * @type { boolean }
  * @memberof GroupsListPrincipalsApi
  */
  usernameOnly?: boolean,
  /**
  * When true, return only org admin users. Applies to user principals only. Not yet implemented: org-admin status requires a BOP/IT lookup not available to this endpoint\'s local-only lookups; the flag is currently accepted but has no filtering effect.
  * @type { boolean }
  * @memberof GroupsListPrincipalsApi
  */
  adminOnly?: boolean,
  /**
  * Filter service accounts by display name (substring match). Only used when principal_type is \'service-account\' or \'all\'.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  serviceAccountName?: string,
  /**
  * Filter service accounts by description (substring match). Only used when principal_type is \'service-account\' or \'all\'.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  serviceAccountDescription?: string,
  /**
  * Filter service accounts by their sub-kind, e.g. \"service_access_token\". Independent of principal_type, which stays \"service-account\" for both kinds. Applied before pagination, so counts and page boundaries reflect the filter. Omit to return both kinds; service accounts whose sub-kind has not been learned from the identity service yet are only returned when this filter is omitted. Only used when principal_type is \"service-account\" or \"all\"; under the principal_type default of \"user\" it has no effect.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  serviceAccountType?: string,
  /**
  * Check membership of specific service account client IDs (comma-separated). Incompatible with other filter parameters. Returns only the matching service accounts that are members of this group.
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  serviceAccountClientIds?: string,
  /**
  *
  * @type { number }
  * @memberof GroupsListPrincipalsApi
  */
  limit?: number,
  /**
  *
  * @type { number }
  * @memberof GroupsListPrincipalsApi
  */
  offset?: number,
  /**
  *
  * @type { string }
  * @memberof GroupsListPrincipalsApi
  */
  orderBy?: string,
  options?: AxiosRequestConfig
}

export type GroupsListPrincipalsReturnType = GroupsPrincipalListResponse;

const isGroupsListPrincipalsObjectParams = (params: [GroupsListPrincipalsParams] | unknown[]): params is [GroupsListPrincipalsParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'uuid')
  }
  return false
}
/**
* List principals who are members of this group. When principal_type is omitted it defaults to \'user\', so the response contains only user principals. Set principal_type=all to get a unified Principal[] containing both users and service accounts, with the type field distinguishing them.
* @summary List group principals
* @param {GroupsListPrincipalsParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const groupsListPrincipalsParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([GroupsListPrincipalsParams] | [string, PrincipalTypeFilter?, string?, string?, boolean?, boolean?, string?, string?, string?, string?, number?, number?, string?, AxiosRequestConfig?])) => {
    const params = isGroupsListPrincipalsObjectParams(config) ? config[0] : ['uuid', 'principalType', 'username', 'principalUsername', 'usernameOnly', 'adminOnly', 'serviceAccountName', 'serviceAccountDescription', 'serviceAccountType', 'serviceAccountClientIds', 'limit', 'offset', 'orderBy', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as GroupsListPrincipalsParams;
    const { uuid, principalType, username, principalUsername, usernameOnly, adminOnly, serviceAccountName, serviceAccountDescription, serviceAccountType, serviceAccountClientIds, limit, offset, orderBy, options = {} } = params;
    const localVarPath = `/groups/{uuid}/principals/`
        .replace(`{${"uuid"}}`, encodeURIComponent(String(uuid)));
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (principalType !== undefined) {
        localVarQueryParameter['principal_type'] = principalType;
    }

    if (username !== undefined) {
        localVarQueryParameter['username'] = username;
    }

    if (principalUsername !== undefined) {
        localVarQueryParameter['principal_username'] = principalUsername;
    }

    if (usernameOnly !== undefined) {
        localVarQueryParameter['username_only'] = usernameOnly;
    }

    if (adminOnly !== undefined) {
        localVarQueryParameter['admin_only'] = adminOnly;
    }

    if (serviceAccountName !== undefined) {
        localVarQueryParameter['service_account_name'] = serviceAccountName;
    }

    if (serviceAccountDescription !== undefined) {
        localVarQueryParameter['service_account_description'] = serviceAccountDescription;
    }

    if (serviceAccountType !== undefined) {
        localVarQueryParameter['service_account_type'] = serviceAccountType;
    }

    if (serviceAccountClientIds !== undefined) {
        localVarQueryParameter['service_account_client_ids'] = serviceAccountClientIds;
    }

    if (limit !== undefined) {
        localVarQueryParameter['limit'] = limit;
    }

    if (offset !== undefined) {
        localVarQueryParameter['offset'] = offset;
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

    return sendRequest<GroupsListPrincipalsReturnType>(Promise.resolve(args));
}

export default groupsListPrincipalsParamCreator;
