import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { Error403, OptInIneligibleResponse, OptInStatus, OptInUpdateRequest } from '../types';


export type OptInUpdateParams = {
  /**
  *
  * @type { OptInUpdateRequest }
  * @memberof OptInUpdateApi
  */
  optInUpdateRequest: OptInUpdateRequest,
  options?: AxiosRequestConfig
}

export type OptInUpdateReturnType = OptInStatus;

const isOptInUpdateObjectParams = (params: [OptInUpdateParams] | unknown[]): params is [OptInUpdateParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'optInUpdateRequest')
  }
  return false
}
/**
*
* @summary Opt the current tenant into V2
* @param {OptInUpdateParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const optInUpdateParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([OptInUpdateParams] | [OptInUpdateRequest, AxiosRequestConfig?])) => {
    const params = isOptInUpdateObjectParams(config) ? config[0] : ['optInUpdateRequest', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as OptInUpdateParams;
    const { optInUpdateRequest, options = {} } = params;
    const localVarPath = `/tenant/opt-in/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'PATCH' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;



    localVarHeaderParameter['Content-Type'] = 'application/json';

    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
        serializeData: optInUpdateRequest,
        auth:[
        {
        // authentication basic_auth required
        // http basic authentication required
        authType: AuthTypeEnum.Basic,
        }
        ]
    };

    return sendRequest<OptInUpdateReturnType>(Promise.resolve(args));
}

export default optInUpdateParamCreator;
