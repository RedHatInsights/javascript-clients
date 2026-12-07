import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { GroupsDestroy400Response, ProblemsProblem401, ProblemsProblem403, ProblemsProblem404, ProblemsProblem500 } from '../types';


export type GroupsRemovePrincipalsParams = {
  /**
  *
  * @type { string }
  * @memberof GroupsRemovePrincipalsApi
  */
  uuid: string,
  /**
  * Comma-separated usernames to remove from the group. At most 100 unique identifiers after deduplication.
  * @type { string }
  * @memberof GroupsRemovePrincipalsApi
  */
  usernames?: string,
  /**
  * Comma-separated service account client IDs to remove from the group. At most 100 unique identifiers after deduplication.
  * @type { string }
  * @memberof GroupsRemovePrincipalsApi
  */
  serviceAccounts?: string,
  options?: AxiosRequestConfig
}

export type GroupsRemovePrincipalsReturnType = void;

const isGroupsRemovePrincipalsObjectParams = (params: [GroupsRemovePrincipalsParams] | unknown[]): params is [GroupsRemovePrincipalsParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'uuid')
  }
  return false
}
/**
* Remove principals from a group in bulk. At least one of usernames or service_accounts must be provided. Note: V1 spelled this query parameter \'service-accounts\'; V2 uses snake_case \'service_accounts\' for consistency with the rest of the V2 contract. All specified principals must be members of the group; if any are not found, the request returns 404 and no removals are performed. Protected-group behavior: system groups return 400.
* @summary Remove principals from a group in bulk
* @param {GroupsRemovePrincipalsParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const groupsRemovePrincipalsParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([GroupsRemovePrincipalsParams] | [string, string?, string?, AxiosRequestConfig?])) => {
    const params = isGroupsRemovePrincipalsObjectParams(config) ? config[0] : ['uuid', 'usernames', 'serviceAccounts', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as GroupsRemovePrincipalsParams;
    const { uuid, usernames, serviceAccounts, options = {} } = params;
    const localVarPath = `/groups/{uuid}/principals/`
        .replace(`{${"uuid"}}`, encodeURIComponent(String(uuid)));
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'DELETE' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (usernames !== undefined) {
        localVarQueryParameter['usernames'] = usernames;
    }

    if (serviceAccounts !== undefined) {
        localVarQueryParameter['service_accounts'] = serviceAccounts;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<GroupsRemovePrincipalsReturnType>(Promise.resolve(args));
}

export default groupsRemovePrincipalsParamCreator;
