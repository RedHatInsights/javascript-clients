import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { GroupsDestroy400Response, ProblemsProblem401, ProblemsProblem403, ProblemsProblem404, ProblemsProblem500 } from '../types';


export type GroupsRemovePrincipalParams = {
  /**
  *
  * @type { string }
  * @memberof GroupsRemovePrincipalApi
  */
  uuid: string,
  /**
  *
  * @type { string }
  * @memberof GroupsRemovePrincipalApi
  */
  principalUuid: string,
  options?: AxiosRequestConfig
}

export type GroupsRemovePrincipalReturnType = void;

const isGroupsRemovePrincipalObjectParams = (params: [GroupsRemovePrincipalParams] | unknown[]): params is [GroupsRemovePrincipalParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'uuid') && Object.prototype.hasOwnProperty.call(params[0], 'principalUuid')
  }
  return false
}
/**
* Remove a single principal from a group by principal UUID. Protected-group behavior: system groups return 400. For bulk removal, use DELETE /groups/{uuid}/principals/ with query parameters.
* @summary Remove a principal from a group
* @param {GroupsRemovePrincipalParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const groupsRemovePrincipalParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([GroupsRemovePrincipalParams] | [string, string, AxiosRequestConfig?])) => {
    const params = isGroupsRemovePrincipalObjectParams(config) ? config[0] : ['uuid', 'principalUuid', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as GroupsRemovePrincipalParams;
    const { uuid, principalUuid, options = {} } = params;
    const localVarPath = `/groups/{uuid}/principals/{principal_uuid}/`
        .replace(`{${"uuid"}}`, encodeURIComponent(String(uuid)))
        .replace(`{${"principal_uuid"}}`, encodeURIComponent(String(principalUuid)));
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'DELETE' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
    };

    return sendRequest<GroupsRemovePrincipalReturnType>(Promise.resolve(args));
}

export default groupsRemovePrincipalParamCreator;
