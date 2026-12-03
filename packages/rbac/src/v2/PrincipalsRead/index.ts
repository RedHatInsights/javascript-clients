import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { Principal, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem404, ProblemsProblem500 } from '../types';


export type PrincipalsReadParams = {
  /**
  *
  * @type { string }
  * @memberof PrincipalsReadApi
  */
  uuid: string,
  options?: AxiosRequestConfig
}

export type PrincipalsReadReturnType = Principal;

const isPrincipalsReadObjectParams = (params: [PrincipalsReadParams] | unknown[]): params is [PrincipalsReadParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true && Object.prototype.hasOwnProperty.call(params[0], 'uuid')
  }
  return false
}
/**
* Retrieve a single principal by UUID
* @summary Retrieve a single principal by UUID
* @param {PrincipalsReadParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const principalsReadParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([PrincipalsReadParams] | [string, AxiosRequestConfig?])) => {
    const params = isPrincipalsReadObjectParams(config) ? config[0] : ['uuid', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as PrincipalsReadParams;
    const { uuid, options = {} } = params;
    const localVarPath = `/principals/{uuid}/`
        .replace(`{${"uuid"}}`, encodeURIComponent(String(uuid)));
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
    };

    return sendRequest<PrincipalsReadReturnType>(Promise.resolve(args));
}

export default principalsReadParamCreator;
