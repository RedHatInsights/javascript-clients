import type { AxiosPromise, AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import { COLLECTION_FORMATS, RequiredError, AuthTypeEnum, DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '@redhat-cloud-services/javascript-clients-shared/common';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import { Configuration } from '@redhat-cloud-services/javascript-clients-shared/configuration';

import type { HostViewCombinedFields, HostViewCombinedFilterValue, HostViewQueryOutput } from '../types';


export type ApiHostViewsGetHostViewsParams = {
  /**
  * Filter by display_name (case-insensitive)
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  displayName?: string,
  /**
  * Filter by FQDN (case-insensitive)
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  fqdn?: string,
  /**
  * Filter by display_name, fqdn, id (case-insensitive)
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  hostnameOrId?: string,
  /**
  * Filter by insights_id
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  insightsId?: string,
  /**
  * Filter by subscription_manager_id
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  subscriptionManagerId?: string,
  /**
  * Filter by provider_id
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  providerId?: string,
  /**
  * Filter by provider_type
  * @type { ApiHostViewsGetHostViewsProviderTypeEnum }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  providerType?: ApiHostViewsGetHostViewsProviderTypeEnum,
  /**
  * Only show hosts last modified after the given date
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  updatedStart?: string,
  /**
  * Only show hosts last modified before the given date
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  updatedEnd?: string,
  /**
  * Only show hosts last checked in after the given date
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  lastCheckInStart?: string,
  /**
  * Only show hosts last checked in before the given date
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  lastCheckInEnd?: string,
  /**
  * Filter by workspace name
  * @type { Array<string> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  workspaceName?: Array<string>,
  /**
  * Filter by workspace ID (UUID format)
  * @type { Array<string> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  workspaceId?: Array<string>,
  /**
  * Accepted for compatibility. The value is ignored and does not filter the result.
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  branchId?: string,
  /**
  * A number of items to return per page.
  * @type { number }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  perPage?: number,
  /**
  * A page number of the items to return.
  * @type { number }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  page?: number,
  /**
  * Ordering field for host views. Accepts standard host columns or application metrics using `app:field` format. Use together with `order_how`. **Host fields:** `display_name`, `group_name`, `updated`, `operating_system`, `last_check_in`, `status` **App fields:** See `AppSortableFields` schema for the full list of available application sort fields (e.g. `vulnerability:critical_cves`, `advisor:recommendations`).
  * @type { ApiHostViewsGetHostViewsOrderByEnum }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  orderBy?: ApiHostViewsGetHostViewsOrderByEnum,
  /**
  * Direction of the ordering (case-insensitive); defaults to ASC for display_name, and to DESC for updated and operating_system
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  orderHow?: string,
  /**
  * Culling states of the hosts. Default: fresh, stale and stale_warning
  * @type { Array<ApiHostViewsGetHostViewsStalenessEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  staleness?: Array<ApiHostViewsGetHostViewsStalenessEnum>,
  /**
  * Filters systems by tag(s). Specify multiple tags as a comma-separated list (e.g. insights-client/security=strict,env/type=prod). Tags with the same namespace and key (their identity) are OR\'d (match any value); tags with different identities are AND\'d (must match all).
  * @type { Array<string> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  tags?: Array<string>,
  /**
  * Filters out any host not registered by the specified reporters
  * @type { Array<ApiHostViewsGetHostViewsRegisteredWithEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  registeredWith?: Array<ApiHostViewsGetHostViewsRegisteredWithEnum>,
  /**
  * Filters systems by type
  * @type { Array<ApiHostViewsGetHostViewsSystemTypeEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  systemType?: Array<ApiHostViewsGetHostViewsSystemTypeEnum>,
  /**
  * Filters hosts based on system_profile fields and/or application data metrics. Both filter types can be combined in a single request. <br /><br /> **System profile filters** use the syntax `filter[system_profile][field][operator]=value`. For example: <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?filter[system_profile][host_type][eq]=edge\" <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?filter[system_profile][operating_system][name][eq]=rhel\" <br /><br /> **Application data filters** use the syntax `filter[app_name][field_name][operator]=value`. For example: <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?filter[vulnerability][critical_cves][gte]=1\" <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?filter[patch][template_name][eq]=production\" <br /><br /> **Combined** example: <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?filter[system_profile][host_type][eq]=edge&filter[vulnerability][critical_cves][gte]=1\"
  * @type { { [key: string]: HostViewCombinedFilterValue; } }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  filter?: { [key: string]: HostViewCombinedFilterValue; },
  /**
  * Selects which system_profile fields and/or application data fields to include in the response. Both can be requested in a single call. <br /><br /> **System profile fields:** `fields[system_profile]=arch,host_type` returns only the requested system_profile fields on each host. When not specified, no system_profile data is returned (default behavior). <br /><br /> **Application data fields:** `fields[advisor]=recommendations` returns only the requested fields for that application. When not specified, all fields from all applications are returned by default. <br /><br /> **Application shorthand:** `fields[app_data]=true` explicitly requests all application data for all apps. <br /><br /> **Combined** example: <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;\"?fields[system_profile]=arch,os_release&fields[advisor]=recommendations\"
  * @type { HostViewCombinedFields }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  fields?: HostViewCombinedFields,
  /**
  * Filters hosts by Advisor recommendation severity. Repeat the parameter for multiple values (recommendation_severity=critical&recommendation_severity=low). Values are OR. critical, important, moderate, and low match hosts whose count for that severity is greater than 0. not_analyzed matches hosts with no Advisor data.
  * @type { Array<ApiHostViewsGetHostViewsRecommendationSeverityEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  recommendationSeverity?: Array<ApiHostViewsGetHostViewsRecommendationSeverityEnum>,
  /**
  * Filters hosts by Advisor incident status. Repeat the parameter for multiple values (incident_status=present&incident_status=not_analyzed). Values are OR. present matches incidents greater than 0. not_present matches a published Advisor row with incidents equal to 0. not_analyzed matches hosts with no Advisor data.
  * @type { Array<ApiHostViewsGetHostViewsIncidentStatusEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  incidentStatus?: Array<ApiHostViewsGetHostViewsIncidentStatusEnum>,
  /**
  * Filters hosts by Vulnerability CVE severity. Repeat the parameter for multiple values (cve_severity=critical&cve_severity=low). Values are OR. critical, important, moderate, and low match hosts whose count for that severity is greater than 0. not_evaluated matches hosts with no Vulnerability data.
  * @type { Array<ApiHostViewsGetHostViewsCveSeverityEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  cveSeverity?: Array<ApiHostViewsGetHostViewsCveSeverityEnum>,
  /**
  * Filters hosts by CVEs with known exploits. Repeat the parameter for multiple values (known_exploit=present&known_exploit=not_evaluated). Values are OR. present matches cves_with_known_exploits greater than 0. not_present matches a published Vulnerability row with that count equal to 0. not_evaluated matches hosts with no Vulnerability data.
  * @type { Array<ApiHostViewsGetHostViewsKnownExploitEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  knownExploit?: Array<ApiHostViewsGetHostViewsKnownExploitEnum>,
  /**
  * Filters hosts by CVEs with security rules. Repeat the parameter for multiple values (security_rule=present&security_rule=not_evaluated). Values are OR. present matches cves_with_security_rules greater than 0. not_present matches a published Vulnerability row with that count equal to 0. not_evaluated matches hosts with no Vulnerability data.
  * @type { Array<ApiHostViewsGetHostViewsSecurityRuleEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  securityRule?: Array<ApiHostViewsGetHostViewsSecurityRuleEnum>,
  /**
  * Filters hosts by Content installable advisory type. Repeat the parameter for multiple values (installable_advisory_type=security&installable_advisory_type=bugfix). Values are OR. security, bugfix, enhancement, and other match hosts whose installable count for that type is greater than 0. not_evaluated matches hosts with no Content data.
  * @type { Array<ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  installableAdvisoryType?: Array<ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum>,
  /**
  * Filters hosts by Content template assignment. present matches a published Content row whose template_uuid is set. not_present matches a published Content row whose template_uuid is null. A host with no Content data matches neither value.
  * @type { ApiHostViewsGetHostViewsTemplateEnum }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  template?: ApiHostViewsGetHostViewsTemplateEnum,
  /**
  * Filters hosts by Malware last scan result. Repeat the parameter for multiple values (last_scan_result=present&last_scan_result=not_scanned). Values are OR. present matches hosts whose last scan matched. not_present matches hosts whose last scan did not match. not_scanned matches hosts with no Malware data. Malware rows with no recorded scan match none of these values.
  * @type { Array<ApiHostViewsGetHostViewsLastScanResultEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  lastScanResult?: Array<ApiHostViewsGetHostViewsLastScanResultEnum>,
  /**
  * Only show hosts whose Malware last_scan is at or after this time. A host with no last_scan matches neither bound.
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  lastScanStart?: string,
  /**
  * Only show hosts whose Malware last_scan is at or before this time. A host with no last_scan matches neither bound.
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  lastScanEnd?: string,
  /**
  * Filters hosts by Compliance policy assignment. Repeat the parameter for multiple values (policy_assignment=assigned&policy_assignment=not_assigned). Values are OR. assigned matches a Compliance row whose policies list has at least one policy. not_assigned matches a Compliance row whose policies value is an empty list. A host with no Compliance data matches neither value.
  * @type { Array<ApiHostViewsGetHostViewsPolicyAssignmentEnum> }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  policyAssignment?: Array<ApiHostViewsGetHostViewsPolicyAssignmentEnum>,
  /**
  * Only show hosts whose Compliance last_scan is at or after this time. A host with no last_scan matches neither bound.
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  complianceLastScanStart?: string,
  /**
  * Only show hosts whose Compliance last_scan is at or before this time. A host with no last_scan matches neither bound.
  * @type { string }
  * @memberof ApiHostViewsGetHostViewsApi
  */
  complianceLastScanEnd?: string,
  options?: AxiosRequestConfig
}
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsProviderTypeEnum = {
    Alibaba: 'alibaba',
    Aws: 'aws',
    Azure: 'azure',
    Discovery: 'discovery',
    Gcp: 'gcp',
    Ibm: 'ibm'
} as const;
export type ApiHostViewsGetHostViewsProviderTypeEnum = typeof ApiHostViewsGetHostViewsProviderTypeEnum[keyof typeof ApiHostViewsGetHostViewsProviderTypeEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsOrderByEnum = {
    DisplayName: 'display_name',
    GroupName: 'group_name',
    Updated: 'updated',
    OperatingSystem: 'operating_system',
    LastCheckIn: 'last_check_in',
    Status: 'status',
    Advisorrecommendations: 'advisor:recommendations',
    Advisorincidents: 'advisor:incidents',
    Advisorcritical: 'advisor:critical',
    Advisorimportant: 'advisor:important',
    Advisormoderate: 'advisor:moderate',
    Advisorlow: 'advisor:low',
    AdvisorseverityPriority: 'advisor:severity_priority',
    VulnerabilitytotalCves: 'vulnerability:total_cves',
    VulnerabilitycriticalCves: 'vulnerability:critical_cves',
    VulnerabilityimportantCves: 'vulnerability:important_cves',
    VulnerabilitymoderateCves: 'vulnerability:moderate_cves',
    VulnerabilitylowCves: 'vulnerability:low_cves',
    VulnerabilityseverityPriority: 'vulnerability:severity_priority',
    VulnerabilitycvesWithSecurityRules: 'vulnerability:cves_with_security_rules',
    VulnerabilitycvesWithKnownExploits: 'vulnerability:cves_with_known_exploits',
    PatchadvisoriesTotalInstallable: 'patch:advisories_total_installable',
    PatchadvisoriesTotalApplicable: 'patch:advisories_total_applicable',
    PatchadvisoriesRhsaInstallable: 'patch:advisories_rhsa_installable',
    PatchadvisoriesRhbaInstallable: 'patch:advisories_rhba_installable',
    PatchadvisoriesRheaInstallable: 'patch:advisories_rhea_installable',
    PatchadvisoriesOtherInstallable: 'patch:advisories_other_installable',
    PatchadvisoriesRhsaApplicable: 'patch:advisories_rhsa_applicable',
    PatchadvisoriesRhbaApplicable: 'patch:advisories_rhba_applicable',
    PatchadvisoriesRheaApplicable: 'patch:advisories_rhea_applicable',
    PatchadvisoriesOtherApplicable: 'patch:advisories_other_applicable',
    PatchpackagesInstallable: 'patch:packages_installable',
    PatchpackagesApplicable: 'patch:packages_applicable',
    PatchpackagesInstalled: 'patch:packages_installed',
    PatchtemplateName: 'patch:template_name',
    RemediationsremediationsPlans: 'remediations:remediations_plans',
    CompliancelastScan: 'compliance:last_scan',
    CompliancepoliciesCount: 'compliance:policies_count',
    MalwarelastMatches: 'malware:last_matches',
    MalwaretotalMatches: 'malware:total_matches',
    MalwarelastScan: 'malware:last_scan',
    MalwarelastStatus: 'malware:last_status'
} as const;
export type ApiHostViewsGetHostViewsOrderByEnum = typeof ApiHostViewsGetHostViewsOrderByEnum[keyof typeof ApiHostViewsGetHostViewsOrderByEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsStalenessEnum = {
    Fresh: 'fresh',
    Stale: 'stale',
    StaleWarning: 'stale_warning',
    Unknown: 'unknown'
} as const;
export type ApiHostViewsGetHostViewsStalenessEnum = typeof ApiHostViewsGetHostViewsStalenessEnum[keyof typeof ApiHostViewsGetHostViewsStalenessEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsRegisteredWithEnum = {
    Insights: 'insights',
    Yupana: 'yupana',
    Satellite: 'satellite',
    Discovery: 'discovery',
    Puptoo: 'puptoo',
    RhsmConduit: 'rhsm-conduit',
    CloudConnector: 'cloud-connector',
    NotYupana: '!yupana',
    NotSatellite: '!satellite',
    NotDiscovery: '!discovery',
    NotPuptoo: '!puptoo',
    NotRhsmConduit: '!rhsm-conduit',
    NotCloudConnector: '!cloud-connector'
} as const;
export type ApiHostViewsGetHostViewsRegisteredWithEnum = typeof ApiHostViewsGetHostViewsRegisteredWithEnum[keyof typeof ApiHostViewsGetHostViewsRegisteredWithEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsSystemTypeEnum = {
    Conventional: 'conventional',
    Bootc: 'bootc',
    Edge: 'edge',
    Cluster: 'cluster'
} as const;
export type ApiHostViewsGetHostViewsSystemTypeEnum = typeof ApiHostViewsGetHostViewsSystemTypeEnum[keyof typeof ApiHostViewsGetHostViewsSystemTypeEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsRecommendationSeverityEnum = {
    Critical: 'critical',
    Important: 'important',
    Moderate: 'moderate',
    Low: 'low',
    NotAnalyzed: 'not_analyzed'
} as const;
export type ApiHostViewsGetHostViewsRecommendationSeverityEnum = typeof ApiHostViewsGetHostViewsRecommendationSeverityEnum[keyof typeof ApiHostViewsGetHostViewsRecommendationSeverityEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsIncidentStatusEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotAnalyzed: 'not_analyzed'
} as const;
export type ApiHostViewsGetHostViewsIncidentStatusEnum = typeof ApiHostViewsGetHostViewsIncidentStatusEnum[keyof typeof ApiHostViewsGetHostViewsIncidentStatusEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsCveSeverityEnum = {
    Critical: 'critical',
    Important: 'important',
    Moderate: 'moderate',
    Low: 'low',
    NotEvaluated: 'not_evaluated'
} as const;
export type ApiHostViewsGetHostViewsCveSeverityEnum = typeof ApiHostViewsGetHostViewsCveSeverityEnum[keyof typeof ApiHostViewsGetHostViewsCveSeverityEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsKnownExploitEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotEvaluated: 'not_evaluated'
} as const;
export type ApiHostViewsGetHostViewsKnownExploitEnum = typeof ApiHostViewsGetHostViewsKnownExploitEnum[keyof typeof ApiHostViewsGetHostViewsKnownExploitEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsSecurityRuleEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotEvaluated: 'not_evaluated'
} as const;
export type ApiHostViewsGetHostViewsSecurityRuleEnum = typeof ApiHostViewsGetHostViewsSecurityRuleEnum[keyof typeof ApiHostViewsGetHostViewsSecurityRuleEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum = {
    Security: 'security',
    Bugfix: 'bugfix',
    Enhancement: 'enhancement',
    Other: 'other',
    NotEvaluated: 'not_evaluated'
} as const;
export type ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum = typeof ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum[keyof typeof ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsTemplateEnum = {
    Present: 'present',
    NotPresent: 'not_present'
} as const;
export type ApiHostViewsGetHostViewsTemplateEnum = typeof ApiHostViewsGetHostViewsTemplateEnum[keyof typeof ApiHostViewsGetHostViewsTemplateEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsLastScanResultEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotScanned: 'not_scanned'
} as const;
export type ApiHostViewsGetHostViewsLastScanResultEnum = typeof ApiHostViewsGetHostViewsLastScanResultEnum[keyof typeof ApiHostViewsGetHostViewsLastScanResultEnum];
/**
  * @export
  * @enum {string}
  */
export const ApiHostViewsGetHostViewsPolicyAssignmentEnum = {
    Assigned: 'assigned',
    NotAssigned: 'not_assigned'
} as const;
export type ApiHostViewsGetHostViewsPolicyAssignmentEnum = typeof ApiHostViewsGetHostViewsPolicyAssignmentEnum[keyof typeof ApiHostViewsGetHostViewsPolicyAssignmentEnum];

export type ApiHostViewsGetHostViewsReturnType = HostViewQueryOutput;

const isApiHostViewsGetHostViewsObjectParams = (params: [ApiHostViewsGetHostViewsParams] | unknown[]): params is [ApiHostViewsGetHostViewsParams] => {
  const l = params.length === 1
  if(l && typeof params[0] === 'object' && !Array.isArray(params[0])) {
    return true
  }
  return false
}
/**
* Read a combined view of hosts with optional application data such as Advisor, Vulnerability, Compliance, Patch, and others. Each result includes the host\'s tags. Application joins are opt-in and controlled through the fields parameter.<br /><br /> Required permissions: inventory:hosts:read. App data is filtered by per-service permissions — services the user lacks read access for are omitted from app_data and listed in denied_services. Sorting or filtering by a denied service returns 403.
* @summary Read aggregated host and application data
* @param {ApiHostViewsGetHostViewsParams} config with all available params.
* @param {*} [options] Override http request option.
* @throws {RequiredError}
*/
export const apiHostViewsGetHostViewsParamCreator = async (sendRequest: BaseAPI["sendRequest"], ...config: ([ApiHostViewsGetHostViewsParams] | [string, string, string, string, string, string, ApiHostViewsGetHostViewsProviderTypeEnum, string, string, string, string, Array<string>, Array<string>, string, number, number, ApiHostViewsGetHostViewsOrderByEnum, string, Array<ApiHostViewsGetHostViewsStalenessEnum>, Array<string>, Array<ApiHostViewsGetHostViewsRegisteredWithEnum>, Array<ApiHostViewsGetHostViewsSystemTypeEnum>, { [key: string]: HostViewCombinedFilterValue; }, HostViewCombinedFields, Array<ApiHostViewsGetHostViewsRecommendationSeverityEnum>, Array<ApiHostViewsGetHostViewsIncidentStatusEnum>, Array<ApiHostViewsGetHostViewsCveSeverityEnum>, Array<ApiHostViewsGetHostViewsKnownExploitEnum>, Array<ApiHostViewsGetHostViewsSecurityRuleEnum>, Array<ApiHostViewsGetHostViewsInstallableAdvisoryTypeEnum>, ApiHostViewsGetHostViewsTemplateEnum, Array<ApiHostViewsGetHostViewsLastScanResultEnum>, string, string, Array<ApiHostViewsGetHostViewsPolicyAssignmentEnum>, string, string, AxiosRequestConfig])) => {
    const params = isApiHostViewsGetHostViewsObjectParams(config) ? config[0] : ['displayName', 'fqdn', 'hostnameOrId', 'insightsId', 'subscriptionManagerId', 'providerId', 'providerType', 'updatedStart', 'updatedEnd', 'lastCheckInStart', 'lastCheckInEnd', 'workspaceName', 'workspaceId', 'branchId', 'perPage', 'page', 'orderBy', 'orderHow', 'staleness', 'tags', 'registeredWith', 'systemType', 'filter', 'fields', 'recommendationSeverity', 'incidentStatus', 'cveSeverity', 'knownExploit', 'securityRule', 'installableAdvisoryType', 'template', 'lastScanResult', 'lastScanStart', 'lastScanEnd', 'policyAssignment', 'complianceLastScanStart', 'complianceLastScanEnd', 'options'].reduce((acc, curr, index) => ({ ...acc, [curr]: config[index] }), {}) as ApiHostViewsGetHostViewsParams;
    const { displayName, fqdn, hostnameOrId, insightsId, subscriptionManagerId, providerId, providerType, updatedStart, updatedEnd, lastCheckInStart, lastCheckInEnd, workspaceName, workspaceId, branchId, perPage, page, orderBy, orderHow, staleness, tags, registeredWith, systemType, filter, fields, recommendationSeverity, incidentStatus, cveSeverity, knownExploit, securityRule, installableAdvisoryType, template, lastScanResult, lastScanStart, lastScanEnd, policyAssignment, complianceLastScanStart, complianceLastScanEnd, options = {} } = params;
    const localVarPath = `/beta/hosts-view`;
    // use dummy base URL string because the URL constructor only accepts absolute URLs.
    const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
    const localVarRequestOptions = { method: 'GET' as Method, ...options};
    const localVarHeaderParameter = {} as any;
    const localVarQueryParameter = {} as any;

    if (displayName !== undefined) {
        localVarQueryParameter['display_name'] = displayName;
    }

    if (fqdn !== undefined) {
        localVarQueryParameter['fqdn'] = fqdn;
    }

    if (hostnameOrId !== undefined) {
        localVarQueryParameter['hostname_or_id'] = hostnameOrId;
    }

    if (insightsId !== undefined) {
        localVarQueryParameter['insights_id'] = insightsId;
    }

    if (subscriptionManagerId !== undefined) {
        localVarQueryParameter['subscription_manager_id'] = subscriptionManagerId;
    }

    if (providerId !== undefined) {
        localVarQueryParameter['provider_id'] = providerId;
    }

    if (providerType !== undefined) {
        localVarQueryParameter['provider_type'] = providerType;
    }

    if (updatedStart !== undefined) {
        localVarQueryParameter['updated_start'] = (updatedStart as any instanceof Date) ?
            (updatedStart as any).toISOString() :
            updatedStart;
    }

    if (updatedEnd !== undefined) {
        localVarQueryParameter['updated_end'] = (updatedEnd as any instanceof Date) ?
            (updatedEnd as any).toISOString() :
            updatedEnd;
    }

    if (lastCheckInStart !== undefined) {
        localVarQueryParameter['last_check_in_start'] = (lastCheckInStart as any instanceof Date) ?
            (lastCheckInStart as any).toISOString() :
            lastCheckInStart;
    }

    if (lastCheckInEnd !== undefined) {
        localVarQueryParameter['last_check_in_end'] = (lastCheckInEnd as any instanceof Date) ?
            (lastCheckInEnd as any).toISOString() :
            lastCheckInEnd;
    }

    if (workspaceName) {
        localVarQueryParameter['workspace_name'] = workspaceName;
    }

    if (workspaceId) {
        localVarQueryParameter['workspace_id'] = workspaceId;
    }

    if (branchId !== undefined) {
        localVarQueryParameter['branch_id'] = branchId;
    }

    if (perPage !== undefined) {
        localVarQueryParameter['per_page'] = perPage;
    }

    if (page !== undefined) {
        localVarQueryParameter['page'] = page;
    }

    if (orderBy !== undefined) {
        localVarQueryParameter['order_by'] = orderBy;
    }

    if (orderHow !== undefined) {
        localVarQueryParameter['order_how'] = orderHow;
    }

    if (staleness) {
        localVarQueryParameter['staleness'] = staleness;
    }

    if (tags) {
        localVarQueryParameter['tags'] = tags;
    }

    if (registeredWith) {
        localVarQueryParameter['registered_with'] = registeredWith;
    }

    if (systemType) {
        localVarQueryParameter['system_type'] = systemType;
    }

    if (filter !== undefined) {
        localVarQueryParameter['filter'] = filter;
    }

    if (fields !== undefined) {
        localVarQueryParameter['fields'] = fields;
    }

    if (recommendationSeverity) {
        localVarQueryParameter['recommendation_severity'] = recommendationSeverity;
    }

    if (incidentStatus) {
        localVarQueryParameter['incident_status'] = incidentStatus;
    }

    if (cveSeverity) {
        localVarQueryParameter['cve_severity'] = cveSeverity;
    }

    if (knownExploit) {
        localVarQueryParameter['known_exploit'] = knownExploit;
    }

    if (securityRule) {
        localVarQueryParameter['security_rule'] = securityRule;
    }

    if (installableAdvisoryType) {
        localVarQueryParameter['installable_advisory_type'] = installableAdvisoryType;
    }

    if (template !== undefined) {
        localVarQueryParameter['template'] = template;
    }

    if (lastScanResult) {
        localVarQueryParameter['last_scan_result'] = lastScanResult;
    }

    if (lastScanStart !== undefined) {
        localVarQueryParameter['last_scan_start'] = (lastScanStart as any instanceof Date) ?
            (lastScanStart as any).toISOString() :
            lastScanStart;
    }

    if (lastScanEnd !== undefined) {
        localVarQueryParameter['last_scan_end'] = (lastScanEnd as any instanceof Date) ?
            (lastScanEnd as any).toISOString() :
            lastScanEnd;
    }

    if (policyAssignment) {
        localVarQueryParameter['policy_assignment'] = policyAssignment;
    }

    if (complianceLastScanStart !== undefined) {
        localVarQueryParameter['compliance_last_scan_start'] = (complianceLastScanStart as any instanceof Date) ?
            (complianceLastScanStart as any).toISOString() :
            complianceLastScanStart;
    }

    if (complianceLastScanEnd !== undefined) {
        localVarQueryParameter['compliance_last_scan_end'] = (complianceLastScanEnd as any instanceof Date) ?
            (complianceLastScanEnd as any).toISOString() :
            complianceLastScanEnd;
    }



    setSearchParams(localVarUrlObj, localVarQueryParameter);
    localVarRequestOptions.headers = {...localVarHeaderParameter, ...options.headers};

    const args = {
        urlObj: localVarUrlObj,
        options: localVarRequestOptions,
        auth:[
        {
        // authentication ApiKeyAuth required
        // in header with key required
        authType: AuthTypeEnum.InHeader,
        authKey: "x-rh-identity"
        }
        ]
    };

    return sendRequest<ApiHostViewsGetHostViewsReturnType>(Promise.resolve(args));
}

export default apiHostViewsGetHostViewsParamCreator;
