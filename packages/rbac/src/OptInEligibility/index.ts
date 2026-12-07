import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { Error403, OptInEligibility200Response } from '../types';


export type OptInEligibilityParams = {
  options?: AxiosRequestConfig
}

export type OptInEligibilityReturnType = OptInEligibility200Response;

const isOptInEligibilityObjectParams = (params: [OptInEligibilityParams] | unknown[]): params is [OptInEligibilityParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'options')
  }
  return false
}
/**
*
* @summary Get information about whether the current tenant can be opted into V2
* @param {OptInEligibilityParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const optInEligibilityParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([OptInEligibilityParams] | [AxiosRequestConfig?])) => {
    const params = isOptInEligibilityObjectParams(config) ? config[0] : ['options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as OptInEligibilityParams;
    const { options = {} } = params;
    const localVarPath = `/tenant/opt-in/eligibility/`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
        auth:[
        {
        // authentication basic_auth required
        // http basic authentication required
        authType: AuthTypeEnum.Basic,
        }
        ]
    };

    return sendRequest<OptInEligibilityReturnType>(Promise.resolve(args));
}

export default optInEligibilityParamCreator;
