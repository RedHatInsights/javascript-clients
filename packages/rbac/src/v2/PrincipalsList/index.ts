import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { PrincipalListResponse, PrincipalType, ProblemsProblem400, ProblemsProblem401, ProblemsProblem403, ProblemsProblem500 } from '../types';


export type PrincipalsListParams = {
  /**
  *
  * @type { number }
  * @memberof PrincipalsListApi
  */
  limit?: number,
  /**
  *
  * @type { number }
  * @memberof PrincipalsListApi
  */
  offset?: number,
  /**
  * Filter by username. Case-insensitive substring match by default; use * for glob patterns (e.g. jd*).
  * @type { string }
  * @memberof PrincipalsListApi
  */
  username?: string,
  /**
  * Filter by principal type: user or service-account.
  * @type { PrincipalType }
  * @memberof PrincipalsListApi
  */
  type?: PrincipalType,
  /**
  * Filter service accounts by their sub-kind, e.g. \"service_access_token\". Independent of `type`, which stays \"service-account\" for both kinds, so `type=service-account` keeps returning both. Omit to return both kinds; service accounts whose sub-kind has not been learned from the identity service yet are only returned when this filter is omitted.
  * @type { string }
  * @memberof PrincipalsListApi
  */
  serviceAccountType?: string,
  /**
  * Sort by specified field, prefix with \'-\' for descending order. Allowed fields: username.
  * @type { string }
  * @memberof PrincipalsListApi
  */
  orderBy?: string,
  options?: AxiosRequestConfig
}

export type PrincipalsListReturnType = PrincipalListResponse;

const isPrincipalsListObjectParams = (params: [PrincipalsListParams] | unknown[]): params is [PrincipalsListParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* List the principals for a tenant. Uses offset pagination (`limit`, `offset`). Max limit 1000.
* @summary List the principals for a tenant
* @param {PrincipalsListParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const principalsListParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([PrincipalsListParams] | [number?, number?, string?, PrincipalType?, string?, string?, AxiosRequestConfig?])) => {
    const params = isPrincipalsListObjectParams(config) ? config[0] : ['limit', 'offset', 'username', 'type', 'serviceAccountType', 'orderBy', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as PrincipalsListParams;
    const { limit, offset, username, type, serviceAccountType, orderBy, options = {} } = params;
    const localVarPath = `/principals/`;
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

    if (username !== undefined) {
        localVarQueryParameter['username'] = username;
    }

    if (type !== undefined) {
        localVarQueryParameter['type'] = type;
    }

    if (serviceAccountType !== undefined) {
        localVarQueryParameter['service_account_type'] = serviceAccountType;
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

    return sendRequest<PrincipalsListReturnType>(Promise.resolve(args));
}

export default principalsListParamCreator;
