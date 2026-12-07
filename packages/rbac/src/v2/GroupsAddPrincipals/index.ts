import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { GroupsAddPrincipalsInput, GroupsDestroy400Response, GroupsGroup, ProblemsProblem401, ProblemsProblem403, ProblemsProblem404, ProblemsProblem409, ProblemsProblem500, ProblemsProblem503 } from '../types';


export type GroupsAddPrincipalsParams = {
  /**
  *
  * @type { string }
  * @memberof GroupsAddPrincipalsApi
  */
  uuid: string,
  /**
  *
  * @type { GroupsAddPrincipalsInput }
  * @memberof GroupsAddPrincipalsApi
  */
  groupsAddPrincipalsInput: GroupsAddPrincipalsInput,
  options?: AxiosRequestConfig
}

export type GroupsAddPrincipalsReturnType = GroupsGroup;

const isGroupsAddPrincipalsObjectParams = (params: [GroupsAddPrincipalsParams] | unknown[]): params is [GroupsAddPrincipalsParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'uuid') && Object.prototype.hasOwnProperty.call(params[0], 'groupsAddPrincipalsInput')
  }
  return false
}
/**
* Add principals to a group. At least one of usernames or service_accounts must contain items. Protected-group behavior: system groups return 400; platform_default and admin_default groups allow adding members. Returns 409 Conflict when a local principal\'s user_id disagrees with BOP.
* @summary Add principals to a group
* @param {GroupsAddPrincipalsParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const groupsAddPrincipalsParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([GroupsAddPrincipalsParams] | [string, GroupsAddPrincipalsInput, AxiosRequestConfig?])) => {
    const params = isGroupsAddPrincipalsObjectParams(config) ? config[0] : ['uuid', 'groupsAddPrincipalsInput', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as GroupsAddPrincipalsParams;
    const { uuid, groupsAddPrincipalsInput, options = {} } = params;
    const localVarPath = `/groups/{uuid}/principals/`
        .replace(`{${"uuid"}}`, encodeURIComponent(String(uuid)));
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'POST' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;



    localVarHeaderParameter['Content-Type'] = 'application/json';

    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
        serializeData: groupsAddPrincipalsInput,
    };

    return sendRequest<GroupsAddPrincipalsReturnType>(Promise.resolve(args));
}

export default groupsAddPrincipalsParamCreator;
