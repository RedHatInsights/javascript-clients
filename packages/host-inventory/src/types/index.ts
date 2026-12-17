/**
 * Information about a host tag
 * @export
 * @interface ActiveTag
 */
export interface ActiveTag {
    /**
     *
     * @type {StructuredTag}
     * @memberof ActiveTag
     */
    'tag': StructuredTag;
    /**
     * The number of hosts with the given tag. If the value is null this indicates that the count is unknown.
     * @type {number}
     * @memberof ActiveTag
     */
    'count': number | null;
}
/**
 *
 * @export
 * @interface ActiveTags
 */
export interface ActiveTags {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof ActiveTags
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof ActiveTags
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof ActiveTags
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof ActiveTags
     */
    'total': number | null;
    /**
     *
     * @type {Array<ActiveTag>}
     * @memberof ActiveTags
     */
    'results': Array<ActiveTag>;
}
/**
 *
 * @export
 * @interface AdvisorAppData
 */
export interface AdvisorAppData {
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'recommendations'?: number | null;
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'incidents'?: number | null;
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'critical'?: number | null;
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'important'?: number | null;
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'moderate'?: number | null;
    /**
     *
     * @type {number}
     * @memberof AdvisorAppData
     */
    'low'?: number | null;
}
/**
 * Application data fields available for sorting in the /hosts-view endpoint. Use format `app_name:field_name` with the `order_by` parameter.  **Advisor** - `advisor:recommendations` - Number of Advisor recommendations - `advisor:incidents` - Number of Advisor incidents - `advisor:critical` - Critical severity recommendations - `advisor:important` - Important severity recommendations - `advisor:moderate` - Moderate severity recommendations - `advisor:low` - Low severity recommendations - `advisor:severity_priority` - Priority sort by severity (critical > important > moderate > low)  **Vulnerability** - `vulnerability:total_cves` - Total CVE count - `vulnerability:critical_cves` - Critical severity CVEs - `vulnerability:important_cves` - Important severity CVEs - `vulnerability:moderate_cves` - Moderate severity CVEs - `vulnerability:low_cves` - Low severity CVEs - `vulnerability:severity_priority` - Priority sort by severity (critical > important > moderate > low) - `vulnerability:cves_with_security_rules` - CVEs with security rules - `vulnerability:cves_with_known_exploits` - CVEs with known exploits  **Patch** - `patch:advisories_total_installable` - Total installable advisories (sum of all types) - `patch:advisories_total_applicable` - Total applicable advisories (sum of all types) - `patch:advisories_rhsa_installable` - Number of RHSA installable advisories - `patch:advisories_rhba_installable` - Number of RHBA installable advisories - `patch:advisories_rhea_installable` - Number of RHEA installable advisories - `patch:advisories_other_installable` - Number of other installable advisories - `patch:advisories_rhsa_applicable` - Number of RHSA applicable advisories - `patch:advisories_rhba_applicable` - Number of RHBA applicable advisories - `patch:advisories_rhea_applicable` - Number of RHEA applicable advisories - `patch:advisories_other_applicable` - Number of other applicable advisories - `patch:packages_installable` - Number of installable packages - `patch:packages_applicable` - Number of applicable packages - `patch:packages_installed` - Number of installed packages - `patch:template_name` - Patch template name  **Remediations** - `remediations:remediations_plans` - Active remediation plans count  **Compliance** - `compliance:last_scan` - Last compliance scan timestamp - `compliance:policies_count` - Number of compliance policies  **Malware** - `malware:last_matches` - Malware matches count - `malware:total_matches` - Total malware matches count - `malware:last_scan` - Last malware scan timestamp - `malware:last_status` - Last malware detection status
 * @export
 * @enum {string}
 */

export const AppSortableFields = {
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

export type AppSortableFields = typeof AppSortableFields[keyof typeof AppSortableFields];


/**
 *
 * @export
 * @interface CanonicalFactsIn
 */
export interface CanonicalFactsIn {
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'insights_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'subscription_manager_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'satellite_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'bios_uuid'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof CanonicalFactsIn
     */
    'ip_addresses'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'fqdn'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof CanonicalFactsIn
     */
    'mac_addresses'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'provider_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CanonicalFactsIn
     */
    'provider_type'?: string;
}
/**
 *
 * @export
 * @interface CanonicalFactsOut
 */
export interface CanonicalFactsOut {
    /**
     * An ID defined in /etc/insights-client/machine-id. This field is considered a canonical fact.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'insights_id'?: string | null;
    /**
     * A Red Hat Subcription Manager ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'subscription_manager_id'?: string | null;
    /**
     * A Red Hat Satellite ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'satellite_id'?: string | null;
    /**
     * A UUID of the host machine BIOS.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'bios_uuid'?: string | null;
    /**
     * Host’s network IP addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof CanonicalFactsOut
     */
    'ip_addresses'?: Array<string> | null;
    /**
     * A host’s Fully Qualified Domain Name.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'fqdn'?: string | null;
    /**
     * Host’s network interfaces MAC addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof CanonicalFactsOut
     */
    'mac_addresses'?: Array<string> | null;
    /**
     * Host’s reference in the external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM etc. This field is one of the canonical facts and does not work without provider_type.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'provider_id'?: string | null;
    /**
     * Type of external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM, etc. This field is one of the canonical facts and does not workout provider_id.
     * @type {string}
     * @memberof CanonicalFactsOut
     */
    'provider_type'?: string | null;
}
/**
 *
 * @export
 * @interface ComplianceAppData
 */
export interface ComplianceAppData {
    /**
     *
     * @type {Array<object>}
     * @memberof ComplianceAppData
     */
    'policies'?: Array<object> | null;
    /**
     * Number of compliance policies (computed from policies array length)
     * @type {number}
     * @memberof ComplianceAppData
     */
    'policies_count'?: number;
    /**
     *
     * @type {string}
     * @memberof ComplianceAppData
     */
    'last_scan'?: string | null;
}
/**
 * Application-specific metrics and metadata associated with a host.
 * @export
 * @interface ConsumerApplicationsData
 */
export interface ConsumerApplicationsData {
    /**
     *
     * @type {AdvisorAppData}
     * @memberof ConsumerApplicationsData
     */
    'advisor'?: AdvisorAppData;
    /**
     *
     * @type {VulnerabilityAppData}
     * @memberof ConsumerApplicationsData
     */
    'vulnerability'?: VulnerabilityAppData;
    /**
     *
     * @type {PatchAppData}
     * @memberof ConsumerApplicationsData
     */
    'patch'?: PatchAppData;
    /**
     *
     * @type {RemediationsAppData}
     * @memberof ConsumerApplicationsData
     */
    'remediations'?: RemediationsAppData;
    /**
     *
     * @type {ComplianceAppData}
     * @memberof ConsumerApplicationsData
     */
    'compliance'?: ComplianceAppData;
    /**
     *
     * @type {MalwareAppData}
     * @memberof ConsumerApplicationsData
     */
    'malware'?: MalwareAppData;
}
/**
 * Data required to create a check-in record for a host.
 * @export
 * @interface CreateCheckIn
 */
export interface CreateCheckIn {
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'insights_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'subscription_manager_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'satellite_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'bios_uuid'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof CreateCheckIn
     */
    'ip_addresses'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'fqdn'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof CreateCheckIn
     */
    'mac_addresses'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'provider_id'?: string;
    /**
     *
     * @type {string}
     * @memberof CreateCheckIn
     */
    'provider_type'?: string;
    /**
     * How long from now to expect another check-in (in minutes).
     * @type {number}
     * @memberof CreateCheckIn
     */
    'checkin_frequency'?: number;
}
/**
 * Data for setting the user\'s default view.
 * @export
 * @interface DefaultViewIn
 */
export interface DefaultViewIn {
    /**
     * The UUID of the view to pin as the user\'s default.
     * @type {string}
     * @memberof DefaultViewIn
     */
    'view_id': string;
}
/**
 * A set of string facts belonging to a single namespace.
 * @export
 * @interface FactSet
 */
export interface FactSet {
    /**
     * A namespace the facts belong to.
     * @type {string}
     * @memberof FactSet
     */
    'namespace': string;
    /**
     * The facts themselves.
     * @type {object}
     * @memberof FactSet
     */
    'facts': object;
}
/**
 * Data of a single group belonging to an account.
 * @export
 * @interface GroupIn
 */
export interface GroupIn {
    /**
     * A group’s human-readable name. Must contain only letters, numbers, spaces, hyphens, and underscores.
     * @type {string}
     * @memberof GroupIn
     */
    'name'?: string;
    /**
     * A comma-separated list of host IDs that belong to the group.
     * @type {Array<string>}
     * @memberof GroupIn
     */
    'host_ids'?: Array<string> | null;
}
/**
 * Data of a single group belonging to an account.
 * @export
 * @interface GroupOut
 */
export interface GroupOut {
    /**
     *
     * @type {string}
     * @memberof GroupOut
     */
    'id'?: string;
    /**
     * A group’s human-readable name. Must contain only letters, numbers, spaces, hyphens, and underscores.
     * @type {string}
     * @memberof GroupOut
     */
    'name'?: string;
    /**
     * A Red Hat Account number that owns the host.
     * @type {string}
     * @memberof GroupOut
     * @deprecated
     */
    'account'?: string | null;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof GroupOut
     */
    'org_id'?: string;
    /**
     * Whether the group is the \"ungrouped hosts\" group
     * @type {boolean}
     * @memberof GroupOut
     */
    'ungrouped'?: boolean;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof GroupOut
     */
    'created'?: string;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof GroupOut
     */
    'updated'?: string;
}
/**
 * Data of a single group belonging to an account.
 * @export
 * @interface GroupOutWithHostCount
 */
export interface GroupOutWithHostCount {
    /**
     *
     * @type {string}
     * @memberof GroupOutWithHostCount
     */
    'id'?: string;
    /**
     * A group’s human-readable name. Must contain only letters, numbers, spaces, hyphens, and underscores.
     * @type {string}
     * @memberof GroupOutWithHostCount
     */
    'name'?: string;
    /**
     * A Red Hat Account number that owns the host.
     * @type {string}
     * @memberof GroupOutWithHostCount
     * @deprecated
     */
    'account'?: string | null;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof GroupOutWithHostCount
     */
    'org_id'?: string;
    /**
     * Whether the group is the \"ungrouped hosts\" group
     * @type {boolean}
     * @memberof GroupOutWithHostCount
     */
    'ungrouped'?: boolean;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof GroupOutWithHostCount
     */
    'created'?: string;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof GroupOutWithHostCount
     */
    'updated'?: string;
    /**
     * The number of hosts associated with the group.
     * @type {number}
     * @memberof GroupOutWithHostCount
     */
    'host_count'?: number;
}
/**
 * A paginated group search query result with group entries and their Inventory metadata.
 * @export
 * @interface GroupQueryOutput
 */
export interface GroupQueryOutput {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof GroupQueryOutput
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof GroupQueryOutput
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof GroupQueryOutput
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof GroupQueryOutput
     */
    'total': number | null;
    /**
     * Actual group search query result entries.
     * @type {Array<GroupOutWithHostCount>}
     * @memberof GroupQueryOutput
     */
    'results': Array<GroupOutWithHostCount>;
}
/**
 * Host-level query filters that correspond to the /hosts endpoint query parameters. Stored with the view so the frontend can reconstruct the full query when loading hosts for this view.
 * @export
 * @interface HostFilters
 */
export interface HostFilters {
    /**
     * Display name or ID substring search.
     * @type {string}
     * @memberof HostFilters
     */
    'hostname_or_id'?: string;
    /**
     * Culling states to include.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'staleness'?: Array<HostFiltersStalenessEnum>;
    /**
     * Filter by reporting source.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'registered_with'?: Array<string>;
    /**
     * Tag filters in namespace/key=value format.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'tags'?: Array<string>;
    /**
     * Filter by workspace name.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'workspace_name'?: Array<string>;
    /**
     * Filter by workspace ID (UUID format).
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'workspace_id'?: Array<string>;
    /**
     * Start of last check-in date range (ISO 8601).
     * @type {string}
     * @memberof HostFilters
     */
    'last_check_in_start'?: string;
    /**
     * End of last check-in date range (ISO 8601).
     * @type {string}
     * @memberof HostFilters
     */
    'last_check_in_end'?: string;
    /**
     * Start of last-modified date range (ISO 8601).
     * @type {string}
     * @memberof HostFilters
     */
    'updated_start'?: string;
    /**
     * End of last-modified date range (ISO 8601).
     * @type {string}
     * @memberof HostFilters
     */
    'updated_end'?: string;
    /**
     * Filter by system type.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'system_type'?: Array<HostFiltersSystemTypeEnum>;
    /**
     * Filter by Advisor recommendation severity. Values are OR. not_analyzed matches hosts with no Advisor data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'recommendation_severity'?: Array<HostFiltersRecommendationSeverityEnum>;
    /**
     * Filter by Advisor incident status. Values are OR. present matches incidents greater than 0. not_present matches incidents equal to 0. not_analyzed matches hosts with no Advisor data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'incident_status'?: Array<HostFiltersIncidentStatusEnum>;
    /**
     * Filter by Vulnerability CVE severity. Values are OR. not_evaluated matches hosts with no Vulnerability data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'cve_severity'?: Array<HostFiltersCveSeverityEnum>;
    /**
     * Filter by CVEs with known exploits. Values are OR. present matches a count greater than 0. not_present matches a count equal to 0. not_evaluated matches hosts with no Vulnerability data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'known_exploit'?: Array<HostFiltersKnownExploitEnum>;
    /**
     * Filter by CVEs with security rules. Values are OR. present matches a count greater than 0. not_present matches a count equal to 0. not_evaluated matches hosts with no Vulnerability data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'security_rule'?: Array<HostFiltersSecurityRuleEnum>;
    /**
     * Filter by Content installable advisory type. Values are OR. not_evaluated matches hosts with no Content data.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'installable_advisory_type'?: Array<HostFiltersInstallableAdvisoryTypeEnum>;
    /**
     * Filter by Content template assignment. present matches a template_uuid. not_present matches a published Content row with no template_uuid.
     * @type {string}
     * @memberof HostFilters
     */
    'template'?: HostFiltersTemplateEnum;
    /**
     * Filter by Malware last scan result. Values are OR. present matches hosts whose last scan matched. not_present matches hosts whose last scan did not match. not_scanned matches hosts with no Malware data. Malware rows with no recorded scan match none of these values.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'last_scan_result'?: Array<HostFiltersLastScanResultEnum>;
    /**
     * Only show hosts whose Malware last_scan is at or after this time.
     * @type {string}
     * @memberof HostFilters
     */
    'last_scan_start'?: string;
    /**
     * Only show hosts whose Malware last_scan is at or before this time.
     * @type {string}
     * @memberof HostFilters
     */
    'last_scan_end'?: string;
    /**
     * Filter by Compliance policy assignment. Values are OR. assigned matches a policies list with at least one policy. not_assigned matches a policies value of []. A host with no Compliance data matches neither.
     * @type {Array<string>}
     * @memberof HostFilters
     */
    'policy_assignment'?: Array<HostFiltersPolicyAssignmentEnum>;
    /**
     * Only show hosts whose Compliance last_scan is at or after this time.
     * @type {string}
     * @memberof HostFilters
     */
    'compliance_last_scan_start'?: string;
    /**
     * Only show hosts whose Compliance last_scan is at or before this time.
     * @type {string}
     * @memberof HostFilters
     */
    'compliance_last_scan_end'?: string;
}

export const HostFiltersStalenessEnum = {
    Fresh: 'fresh',
    Stale: 'stale',
    StaleWarning: 'stale_warning',
    Unknown: 'unknown'
} as const;

export type HostFiltersStalenessEnum = typeof HostFiltersStalenessEnum[keyof typeof HostFiltersStalenessEnum];
export const HostFiltersSystemTypeEnum = {
    Conventional: 'conventional',
    Bootc: 'bootc',
    Edge: 'edge',
    Cluster: 'cluster'
} as const;

export type HostFiltersSystemTypeEnum = typeof HostFiltersSystemTypeEnum[keyof typeof HostFiltersSystemTypeEnum];
export const HostFiltersRecommendationSeverityEnum = {
    Critical: 'critical',
    Important: 'important',
    Moderate: 'moderate',
    Low: 'low',
    NotAnalyzed: 'not_analyzed'
} as const;

export type HostFiltersRecommendationSeverityEnum = typeof HostFiltersRecommendationSeverityEnum[keyof typeof HostFiltersRecommendationSeverityEnum];
export const HostFiltersIncidentStatusEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotAnalyzed: 'not_analyzed'
} as const;

export type HostFiltersIncidentStatusEnum = typeof HostFiltersIncidentStatusEnum[keyof typeof HostFiltersIncidentStatusEnum];
export const HostFiltersCveSeverityEnum = {
    Critical: 'critical',
    Important: 'important',
    Moderate: 'moderate',
    Low: 'low',
    NotEvaluated: 'not_evaluated'
} as const;

export type HostFiltersCveSeverityEnum = typeof HostFiltersCveSeverityEnum[keyof typeof HostFiltersCveSeverityEnum];
export const HostFiltersKnownExploitEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotEvaluated: 'not_evaluated'
} as const;

export type HostFiltersKnownExploitEnum = typeof HostFiltersKnownExploitEnum[keyof typeof HostFiltersKnownExploitEnum];
export const HostFiltersSecurityRuleEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotEvaluated: 'not_evaluated'
} as const;

export type HostFiltersSecurityRuleEnum = typeof HostFiltersSecurityRuleEnum[keyof typeof HostFiltersSecurityRuleEnum];
export const HostFiltersInstallableAdvisoryTypeEnum = {
    Security: 'security',
    Bugfix: 'bugfix',
    Enhancement: 'enhancement',
    Other: 'other',
    NotEvaluated: 'not_evaluated'
} as const;

export type HostFiltersInstallableAdvisoryTypeEnum = typeof HostFiltersInstallableAdvisoryTypeEnum[keyof typeof HostFiltersInstallableAdvisoryTypeEnum];
export const HostFiltersTemplateEnum = {
    Present: 'present',
    NotPresent: 'not_present'
} as const;

export type HostFiltersTemplateEnum = typeof HostFiltersTemplateEnum[keyof typeof HostFiltersTemplateEnum];
export const HostFiltersLastScanResultEnum = {
    Present: 'present',
    NotPresent: 'not_present',
    NotScanned: 'not_scanned'
} as const;

export type HostFiltersLastScanResultEnum = typeof HostFiltersLastScanResultEnum[keyof typeof HostFiltersLastScanResultEnum];
export const HostFiltersPolicyAssignmentEnum = {
    Assigned: 'assigned',
    NotAssigned: 'not_assigned'
} as const;

export type HostFiltersPolicyAssignmentEnum = typeof HostFiltersPolicyAssignmentEnum[keyof typeof HostFiltersPolicyAssignmentEnum];

/**
 * A single Host ID that belongs to a host.
 * @export
 * @interface HostIdOut
 */
export interface HostIdOut {
    /**
     *
     * @type {string}
     * @memberof HostIdOut
     */
    'id'?: string;
}
/**
 * Data of a single host belonging to an account. Represents the hosts without its Inventory metadata.
 * @export
 * @interface HostOut
 */
export interface HostOut {
    /**
     * An ID defined in /etc/insights-client/machine-id. This field is considered a canonical fact.
     * @type {string}
     * @memberof HostOut
     */
    'insights_id'?: string | null;
    /**
     * A Red Hat Subcription Manager ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostOut
     */
    'subscription_manager_id'?: string | null;
    /**
     * A Red Hat Satellite ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostOut
     */
    'satellite_id'?: string | null;
    /**
     * A UUID of the host machine BIOS.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostOut
     */
    'bios_uuid'?: string | null;
    /**
     * Host’s network IP addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof HostOut
     */
    'ip_addresses'?: Array<string> | null;
    /**
     * A host’s Fully Qualified Domain Name.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostOut
     */
    'fqdn'?: string | null;
    /**
     * Host’s network interfaces MAC addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof HostOut
     */
    'mac_addresses'?: Array<string> | null;
    /**
     * Host’s reference in the external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM etc. This field is one of the canonical facts and does not work without provider_type.
     * @type {string}
     * @memberof HostOut
     */
    'provider_id'?: string | null;
    /**
     * Type of external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM, etc. This field is one of the canonical facts and does not workout provider_id.
     * @type {string}
     * @memberof HostOut
     */
    'provider_type'?: string | null;
    /**
     * A host’s human-readable display name, e.g. in a form of a domain name.
     * @type {string}
     * @memberof HostOut
     */
    'display_name'?: string | null;
    /**
     * The ansible host name for remediations
     * @type {string}
     * @memberof HostOut
     */
    'ansible_host'?: string | null;
    /**
     * A Red Hat Account number that owns the host.
     * @type {string}
     * @memberof HostOut
     * @deprecated
     */
    'account'?: string | null;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof HostOut
     */
    'org_id': string;
    /**
     * A durable and reliable platform-wide host identifier. Applications should use this identifier to reference hosts.
     * @type {string}
     * @memberof HostOut
     */
    'id'?: string;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof HostOut
     */
    'created'?: string;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof HostOut
     */
    'updated'?: string;
    /**
     * A set of facts belonging to the host.
     * @type {Array<FactSet>}
     * @memberof HostOut
     */
    'facts'?: Array<FactSet>;
    /**
     * Timestamp from which the host is considered stale.
     * @type {string}
     * @memberof HostOut
     */
    'stale_timestamp'?: string | null;
    /**
     * Timestamp from which the host is considered too stale to be listed without an explicit toggle.
     * @type {string}
     * @memberof HostOut
     */
    'stale_warning_timestamp'?: string | null;
    /**
     * Timestamp from which the host is considered deleted.
     * @type {string}
     * @memberof HostOut
     */
    'culled_timestamp'?: string | null;
    /**
     * Reporting source of the host. Used when updating the stale_timestamp.
     * @type {string}
     * @memberof HostOut
     */
    'reporter'?: string | null;
    /**
     * Reporting source of the last checkin status, stale_timestamp, and last_check_in.
     * @type {{ [key: string]: PerReporterStaleness; }}
     * @memberof HostOut
     */
    'per_reporter_staleness'?: { [key: string]: PerReporterStaleness; };
    /**
     * The groups that the host belongs to, if any.
     * @type {Array<GroupOut>}
     * @memberof HostOut
     */
    'groups'?: Array<GroupOut>;
    /**
     *
     * @type {HostOutAllOfWorkspace}
     * @memberof HostOut
     */
    'workspace'?: HostOutAllOfWorkspace | null;
    /**
     *
     * @type {SystemProfile}
     * @memberof HostOut
     */
    'system_profile'?: SystemProfile;
    /**
     * Tags associated with the host.
     * @type {Array<StructuredTag>}
     * @memberof HostOut
     */
    'tags'?: Array<StructuredTag>;
    /**
     *
     * @type {string}
     * @memberof HostOut
     */
    'last_check_in'?: string;
    /**
     * The OpenShift cluster ID that the host belongs to, if any.
     * @type {string}
     * @memberof HostOut
     */
    'openshift_cluster_id'?: string | null;
}
/**
 * The workspace that the host belongs to, if any. Contains the same data as the first entry in the groups list.
 * @export
 * @interface HostOutAllOfWorkspace
 */
export interface HostOutAllOfWorkspace {
    /**
     *
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     */
    'id'?: string;
    /**
     * A group’s human-readable name. Must contain only letters, numbers, spaces, hyphens, and underscores.
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     */
    'name'?: string;
    /**
     * A Red Hat Account number that owns the host.
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     * @deprecated
     */
    'account'?: string | null;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     */
    'org_id'?: string;
    /**
     * Whether the group is the \"ungrouped hosts\" group
     * @type {boolean}
     * @memberof HostOutAllOfWorkspace
     */
    'ungrouped'?: boolean;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     */
    'created'?: string;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof HostOutAllOfWorkspace
     */
    'updated'?: string;
}
/**
 * A paginated host search query result with host entries and their Inventory metadata.
 * @export
 * @interface HostQueryOutput
 */
export interface HostQueryOutput {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof HostQueryOutput
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof HostQueryOutput
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof HostQueryOutput
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof HostQueryOutput
     */
    'total': number | null;
    /**
     * Actual host search query result entries.
     * @type {Array<HostOut>}
     * @memberof HostQueryOutput
     */
    'results': Array<HostOut>;
}
/**
 * Individual host record that contains only the host id and system profile
 * @export
 * @interface HostSystemProfileOut
 */
export interface HostSystemProfileOut {
    /**
     *
     * @type {string}
     * @memberof HostSystemProfileOut
     */
    'id'?: string;
    /**
     *
     * @type {SystemProfile}
     * @memberof HostSystemProfileOut
     */
    'system_profile'?: SystemProfile;
}
/**
 * Combined sparse fieldset supporting both system_profile and application data fields. The `system_profile` key selects system profile fields, while all other keys select application data fields. The `app_data` key is an explicit shorthand to request all app data. When omitted, all application data is returned by default but no system_profile data is included.
 * @export
 * @interface HostViewCombinedFields
 */
export interface HostViewCombinedFields {
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'system_profile'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'app_data'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'advisor'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'vulnerability'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'patch'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'remediations'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'compliance'?: { [key: string]: boolean; };
    /**
     * Map of field names to include. Keys are field names, values are always true.
     * @type {{ [key: string]: boolean; }}
     * @memberof HostViewCombinedFields
     */
    'malware'?: { [key: string]: boolean; };
}
/**
 *
 * @export
 * @interface HostViewCombinedFilterValue
 */
export interface HostViewCombinedFilterValue {
}
/**
 * Supported comparison operators for application metrics filtering.  **Value comparisons:** - `eq` - Equal to - `ne` - Not equal to - `gt` - Greater than - `lt` - Less than - `gte` - Greater than or equal to - `lte` - Less than or equal to  **null checks:** - `nil` - Field is null/missing - `not_nil` - Field is not null/exists
 * @export
 * @interface HostViewFilterComparison
 */
export interface HostViewFilterComparison {
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'eq'?: string;
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'ne'?: string;
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'gt'?: string;
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'lt'?: string;
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'gte'?: string;
    /**
     *
     * @type {string}
     * @memberof HostViewFilterComparison
     */
    'lte'?: string;
    /**
     * When true, matches hosts where this field is null/missing.
     * @type {boolean}
     * @memberof HostViewFilterComparison
     */
    'nil'?: boolean;
    /**
     * When true, matches hosts where this field exists and is not null.
     * @type {boolean}
     * @memberof HostViewFilterComparison
     */
    'not_nil'?: boolean;
}
/**
 *
 * @export
 * @interface HostViewHost
 */
export interface HostViewHost {
    /**
     * An ID defined in /etc/insights-client/machine-id. This field is considered a canonical fact.
     * @type {string}
     * @memberof HostViewHost
     */
    'insights_id'?: string | null;
    /**
     * A Red Hat Subcription Manager ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostViewHost
     */
    'subscription_manager_id'?: string | null;
    /**
     * A Red Hat Satellite ID of a RHEL host.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostViewHost
     */
    'satellite_id'?: string | null;
    /**
     * A UUID of the host machine BIOS.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostViewHost
     */
    'bios_uuid'?: string | null;
    /**
     * Host’s network IP addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof HostViewHost
     */
    'ip_addresses'?: Array<string> | null;
    /**
     * A host’s Fully Qualified Domain Name.  This field is considered to be a canonical fact.
     * @type {string}
     * @memberof HostViewHost
     */
    'fqdn'?: string | null;
    /**
     * Host’s network interfaces MAC addresses.  This field is considered to be a canonical fact.
     * @type {Array<string>}
     * @memberof HostViewHost
     */
    'mac_addresses'?: Array<string> | null;
    /**
     * Host’s reference in the external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM etc. This field is one of the canonical facts and does not work without provider_type.
     * @type {string}
     * @memberof HostViewHost
     */
    'provider_id'?: string | null;
    /**
     * Type of external source e.g. Alibaba, AWS EC2, Azure, GCP, IBM, etc. This field is one of the canonical facts and does not workout provider_id.
     * @type {string}
     * @memberof HostViewHost
     */
    'provider_type'?: string | null;
    /**
     * A host’s human-readable display name, e.g. in a form of a domain name.
     * @type {string}
     * @memberof HostViewHost
     */
    'display_name'?: string | null;
    /**
     * The ansible host name for remediations
     * @type {string}
     * @memberof HostViewHost
     */
    'ansible_host'?: string | null;
    /**
     * A Red Hat Account number that owns the host.
     * @type {string}
     * @memberof HostViewHost
     * @deprecated
     */
    'account'?: string | null;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof HostViewHost
     */
    'org_id': string;
    /**
     * A durable and reliable platform-wide host identifier. Applications should use this identifier to reference hosts.
     * @type {string}
     * @memberof HostViewHost
     */
    'id'?: string;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof HostViewHost
     */
    'created'?: string;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof HostViewHost
     */
    'updated'?: string;
    /**
     * A set of facts belonging to the host.
     * @type {Array<FactSet>}
     * @memberof HostViewHost
     */
    'facts'?: Array<FactSet>;
    /**
     * Timestamp from which the host is considered stale.
     * @type {string}
     * @memberof HostViewHost
     */
    'stale_timestamp'?: string | null;
    /**
     * Timestamp from which the host is considered too stale to be listed without an explicit toggle.
     * @type {string}
     * @memberof HostViewHost
     */
    'stale_warning_timestamp'?: string | null;
    /**
     * Timestamp from which the host is considered deleted.
     * @type {string}
     * @memberof HostViewHost
     */
    'culled_timestamp'?: string | null;
    /**
     * Reporting source of the host. Used when updating the stale_timestamp.
     * @type {string}
     * @memberof HostViewHost
     */
    'reporter'?: string | null;
    /**
     * Reporting source of the last checkin status, stale_timestamp, and last_check_in.
     * @type {{ [key: string]: PerReporterStaleness; }}
     * @memberof HostViewHost
     */
    'per_reporter_staleness'?: { [key: string]: PerReporterStaleness; };
    /**
     * The groups that the host belongs to, if any.
     * @type {Array<GroupOut>}
     * @memberof HostViewHost
     */
    'groups'?: Array<GroupOut>;
    /**
     *
     * @type {HostOutAllOfWorkspace}
     * @memberof HostViewHost
     */
    'workspace'?: HostOutAllOfWorkspace | null;
    /**
     *
     * @type {SystemProfile}
     * @memberof HostViewHost
     */
    'system_profile'?: SystemProfile;
    /**
     * Tags associated with the host.
     * @type {Array<StructuredTag>}
     * @memberof HostViewHost
     */
    'tags'?: Array<StructuredTag>;
    /**
     *
     * @type {string}
     * @memberof HostViewHost
     */
    'last_check_in'?: string;
    /**
     * The OpenShift cluster ID that the host belongs to, if any.
     * @type {string}
     * @memberof HostViewHost
     */
    'openshift_cluster_id'?: string | null;
    /**
     *
     * @type {ConsumerApplicationsData}
     * @memberof HostViewHost
     */
    'app_data'?: ConsumerApplicationsData;
}
/**
 * A paginated host view that optionally includes application data joins.
 * @export
 * @interface HostViewQueryOutput
 */
export interface HostViewQueryOutput {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof HostViewQueryOutput
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof HostViewQueryOutput
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof HostViewQueryOutput
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof HostViewQueryOutput
     */
    'total': number | null;
    /**
     * Combined host and application entries.
     * @type {Array<HostViewHost>}
     * @memberof HostViewQueryOutput
     */
    'results': Array<HostViewHost>;
    /**
     * List of app_data service names the user lacks permission for. Present when per-service RBAC is active; omitted when RBAC is bypassed. Allows consumers to distinguish denied services from services with no data.
     * @type {Array<string>}
     * @memberof HostViewQueryOutput
     */
    'denied_services'?: Array<string>;
}
/**
 *
 * @export
 * @interface MalwareAppData
 */
export interface MalwareAppData {
    /**
     *
     * @type {string}
     * @memberof MalwareAppData
     */
    'last_status'?: string | null;
    /**
     *
     * @type {number}
     * @memberof MalwareAppData
     */
    'last_matches'?: number | null;
    /**
     *
     * @type {number}
     * @memberof MalwareAppData
     */
    'total_matches'?: number | null;
    /**
     *
     * @type {string}
     * @memberof MalwareAppData
     */
    'last_scan'?: string | null;
}
/**
 * Error response returned when one or more requested resources are not found.
 * @export
 * @interface NotFoundErrorResponse
 */
export interface NotFoundErrorResponse {
    /**
     * The HTTP status code.
     * @type {number}
     * @memberof NotFoundErrorResponse
     */
    'status': number;
    /**
     * A short summary of the error.
     * @type {string}
     * @memberof NotFoundErrorResponse
     */
    'title': string;
    /**
     * A human-readable description of the error.
     * @type {string}
     * @memberof NotFoundErrorResponse
     */
    'detail': string;
    /**
     * A list of IDs that were requested but not found. This field is included when specific IDs can be identified as missing.
     * @type {Array<string>}
     * @memberof NotFoundErrorResponse
     */
    'not_found_ids'?: Array<string>;
    /**
     * The type of the error.
     * @type {string}
     * @memberof NotFoundErrorResponse
     */
    'type'?: string;
}
/**
 *
 * @export
 * @interface PaginationOut
 */
export interface PaginationOut {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof PaginationOut
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof PaginationOut
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof PaginationOut
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof PaginationOut
     */
    'total': number | null;
}
/**
 *
 * @export
 * @interface PatchAppData
 */
export interface PatchAppData {
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhsa_applicable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhba_applicable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhea_applicable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_other_applicable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhsa_installable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhba_installable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_rhea_installable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'advisories_other_installable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'packages_applicable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'packages_installable'?: number | null;
    /**
     *
     * @type {number}
     * @memberof PatchAppData
     */
    'packages_installed'?: number | null;
    /**
     *
     * @type {string}
     * @memberof PatchAppData
     */
    'template_name'?: string | null;
    /**
     *
     * @type {string}
     * @memberof PatchAppData
     */
    'template_uuid'?: string | null;
}
/**
 * Data of a single host to be updated.
 * @export
 * @interface PatchHostIn
 */
export interface PatchHostIn {
    /**
     * The ansible host name for remediations
     * @type {string}
     * @memberof PatchHostIn
     */
    'ansible_host'?: string;
    /**
     * A host’s human-readable display name, e.g. in a form of a domain name.
     * @type {string}
     * @memberof PatchHostIn
     */
    'display_name'?: string;
}
/**
 *
 * @export
 * @interface PerReporterStaleness
 */
export interface PerReporterStaleness {
    /**
     *
     * @type {string}
     * @memberof PerReporterStaleness
     */
    'last_check_in'?: string;
    /**
     *
     * @type {string}
     * @memberof PerReporterStaleness
     */
    'stale_timestamp'?: string;
    /**
     *
     * @type {string}
     * @memberof PerReporterStaleness
     */
    'stale_warning_timestamp'?: string;
    /**
     *
     * @type {string}
     * @memberof PerReporterStaleness
     */
    'culled_timestamp'?: string;
    /**
     *
     * @type {boolean}
     * @memberof PerReporterStaleness
     */
    'check_in_succeeded'?: boolean;
}
/**
 *
 * @export
 * @interface RemediationsAppData
 */
export interface RemediationsAppData {
    /**
     *
     * @type {number}
     * @memberof RemediationsAppData
     */
    'remediations_plans'?: number | null;
}
/**
 * A paginated group search query result with group entries and their Inventory metadata in paginated resource-types response format.
 * @export
 * @interface ResourceTypesGroupsQueryOutput
 */
export interface ResourceTypesGroupsQueryOutput {
    /**
     *
     * @type {ResourceTypesPaginationOutMeta}
     * @memberof ResourceTypesGroupsQueryOutput
     */
    'meta': ResourceTypesPaginationOutMeta;
    /**
     *
     * @type {ResourceTypesPaginationOutLinks}
     * @memberof ResourceTypesGroupsQueryOutput
     */
    'links': ResourceTypesPaginationOutLinks;
    /**
     * Actual group search query result entries.
     * @type {Array<GroupOutWithHostCount>}
     * @memberof ResourceTypesGroupsQueryOutput
     */
    'data': Array<GroupOutWithHostCount>;
}
/**
 * Data describing a single resource-types RBAC object.
 * @export
 * @interface ResourceTypesOut
 */
export interface ResourceTypesOut {
    /**
     * The name of the resource type
     * @type {string}
     * @memberof ResourceTypesOut
     */
    'value'?: string;
    /**
     * The path for the RBAC endpoint for the resource type
     * @type {string}
     * @memberof ResourceTypesOut
     */
    'path'?: string;
    /**
     *
     * @type {number}
     * @memberof ResourceTypesOut
     */
    'count'?: number;
}
/**
 *
 * @export
 * @interface ResourceTypesPaginationOut
 */
export interface ResourceTypesPaginationOut {
    /**
     *
     * @type {ResourceTypesPaginationOutMeta}
     * @memberof ResourceTypesPaginationOut
     */
    'meta': ResourceTypesPaginationOutMeta;
    /**
     *
     * @type {ResourceTypesPaginationOutLinks}
     * @memberof ResourceTypesPaginationOut
     */
    'links': ResourceTypesPaginationOutLinks;
}
/**
 * A collection of pagination links for resource-types endpoints
 * @export
 * @interface ResourceTypesPaginationOutLinks
 */
export interface ResourceTypesPaginationOutLinks {
    /**
     * The URI path for the first page in the pagination
     * @type {string}
     * @memberof ResourceTypesPaginationOutLinks
     */
    'first': string;
    /**
     * The URI path for the previous page in the pagination
     * @type {string}
     * @memberof ResourceTypesPaginationOutLinks
     */
    'previous': string | null;
    /**
     * The URI path for the next page in the pagination
     * @type {string}
     * @memberof ResourceTypesPaginationOutLinks
     */
    'next': string | null;
    /**
     * The URI path for the last page in the pagination
     * @type {string}
     * @memberof ResourceTypesPaginationOutLinks
     */
    'last': string;
}
/**
 * The metadata for resource-types responses
 * @export
 * @interface ResourceTypesPaginationOutMeta
 */
export interface ResourceTypesPaginationOutMeta {
    /**
     * The total number of objects returned by the query.
     * @type {number}
     * @memberof ResourceTypesPaginationOutMeta
     */
    'count': number;
}
/**
 * A paginated list of resource-types RBAC objects.
 * @export
 * @interface ResourceTypesQueryOutput
 */
export interface ResourceTypesQueryOutput {
    /**
     *
     * @type {ResourceTypesPaginationOutMeta}
     * @memberof ResourceTypesQueryOutput
     */
    'meta': ResourceTypesPaginationOutMeta;
    /**
     *
     * @type {ResourceTypesPaginationOutLinks}
     * @memberof ResourceTypesQueryOutput
     */
    'links': ResourceTypesPaginationOutLinks;
    /**
     * Actual resource-types object data.
     * @type {Array<ResourceTypesOut>}
     * @memberof ResourceTypesQueryOutput
     */
    'data': Array<ResourceTypesOut>;
}
/**
 * @type StalenessId
 * Account Staleness UID
 * @export
 */
export type StalenessId = SystemDefaultId | string;

/**
 * Data of a single account staleness.
 * @export
 * @interface StalenessIn
 */
export interface StalenessIn {
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'conventional_time_to_stale'?: number;
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'conventional_time_to_stale_warning'?: number;
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'conventional_time_to_delete'?: number;
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'immutable_time_to_stale'?: number;
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'immutable_time_to_stale_warning'?: number;
    /**
     *
     * @type {number}
     * @memberof StalenessIn
     */
    'immutable_time_to_delete'?: number;
}
/**
 * Data of a account staleness.
 * @export
 * @interface StalenessOutput
 */
export interface StalenessOutput {
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'conventional_time_to_stale': number;
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'conventional_time_to_stale_warning': number;
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'conventional_time_to_delete': number;
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'immutable_time_to_stale': number;
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'immutable_time_to_stale_warning': number;
    /**
     *
     * @type {number}
     * @memberof StalenessOutput
     */
    'immutable_time_to_delete': number;
    /**
     *
     * @type {StalenessId}
     * @memberof StalenessOutput
     */
    'id': StalenessId;
    /**
     * The Org ID of the tenant that owns the host.
     * @type {string}
     * @memberof StalenessOutput
     */
    'org_id': string;
    /**
     * A timestamp when the entry was created.
     * @type {string}
     * @memberof StalenessOutput
     */
    'created': string | null;
    /**
     * A timestamp when the entry was last updated.
     * @type {string}
     * @memberof StalenessOutput
     */
    'updated': string | null;
}
/**
 *
 * @export
 * @interface StructuredTag
 */
export interface StructuredTag {
    /**
     *
     * @type {string}
     * @memberof StructuredTag
     */
    'namespace'?: string | null;
    /**
     *
     * @type {string}
     * @memberof StructuredTag
     */
    'key'?: string;
    /**
     *
     * @type {string}
     * @memberof StructuredTag
     */
    'value'?: string | null;
}
/**
 *
 * @export
 * @enum {string}
 */

export const SystemDefaultId = {
    SystemDefault: 'system_default'
} as const;

export type SystemDefaultId = typeof SystemDefaultId[keyof typeof SystemDefaultId];


/**
 * Representation of the system profile fields
 * @export
 * @interface SystemProfile
 */
export interface SystemProfile {
    /**
     * A UUID associated with the host\'s RHSM certificate
     * @type {string}
     * @memberof SystemProfile
     */
    'owner_id'?: string;
    /**
     * A UUID associated with a cloud_connector
     * @type {string}
     * @memberof SystemProfile
     */
    'rhc_client_id'?: string;
    /**
     * A UUID associated with the config manager state
     * @type {string}
     * @memberof SystemProfile
     */
    'rhc_config_state'?: string;
    /**
     * The cpu model name
     * @type {string}
     * @memberof SystemProfile
     */
    'cpu_model'?: string;
    /**
     *
     * @type {number}
     * @memberof SystemProfile
     */
    'number_of_cpus'?: number;
    /**
     *
     * @type {number}
     * @memberof SystemProfile
     */
    'number_of_sockets'?: number;
    /**
     *
     * @type {number}
     * @memberof SystemProfile
     */
    'cores_per_socket'?: number;
    /**
     * Number of CPU threads per CPU core. Typical values: 1, 2, 4
     * @type {number}
     * @memberof SystemProfile
     */
    'threads_per_core'?: number;
    /**
     *
     * @type {number}
     * @memberof SystemProfile
     */
    'system_memory_bytes'?: number;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'infrastructure_type'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'infrastructure_vendor'?: string;
    /**
     *
     * @type {Array<SystemProfileNetworkInterface>}
     * @memberof SystemProfile
     */
    'network_interfaces'?: Array<SystemProfileNetworkInterface>;
    /**
     *
     * @type {Array<SystemProfileDiskDevice>}
     * @memberof SystemProfile
     */
    'disk_devices'?: Array<SystemProfileDiskDevice>;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'bios_vendor'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'bios_version'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'bios_release_date'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'cpu_flags'?: Array<string>;
    /**
     *
     * @type {SystemProfileSystemd}
     * @memberof SystemProfile
     */
    'systemd'?: SystemProfileSystemd;
    /**
     *
     * @type {SystemProfileOperatingSystem}
     * @memberof SystemProfile
     */
    'operating_system'?: SystemProfileOperatingSystem;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'os_release'?: string;
    /**
     * The kernel version represented with a three, optionally four, number scheme.
     * @type {string}
     * @memberof SystemProfile
     */
    'os_kernel_version'?: string;
    /**
     * Release name of the system distribution (from yum/dnf)
     * @type {string}
     * @memberof SystemProfile
     */
    'releasever'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'arch'?: string;
    /**
     * The architecture family (from yum/dnf)
     * @type {string}
     * @memberof SystemProfile
     */
    'basearch'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'kernel_modules'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'last_boot_time'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'running_processes'?: Array<string>;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'subscription_status'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'subscription_auto_attach'?: string;
    /**
     *
     * @type {boolean}
     * @memberof SystemProfile
     */
    'katello_agent_running'?: boolean;
    /**
     *
     * @type {boolean}
     * @memberof SystemProfile
     */
    'satellite_managed'?: boolean;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'cloud_provider'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'public_ipv4_addresses'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'public_dns'?: Array<string>;
    /**
     *
     * @type {Array<SystemProfileYumRepo>}
     * @memberof SystemProfile
     */
    'yum_repos'?: Array<SystemProfileYumRepo>;
    /**
     *
     * @type {Array<SystemProfileDnfModule>}
     * @memberof SystemProfile
     */
    'dnf_modules'?: Array<SystemProfileDnfModule>;
    /**
     *
     * @type {Array<SystemProfileInstalledProduct>}
     * @memberof SystemProfile
     */
    'installed_products'?: Array<SystemProfileInstalledProduct>;
    /**
     * The version number of insights client. supports wildcards
     * @type {string}
     * @memberof SystemProfile
     */
    'insights_client_version'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'insights_egg_version'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfile
     */
    'captured_date'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'installed_packages'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'installed_packages_delta'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'gpg_pubkeys'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'installed_services'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfile
     */
    'enabled_services'?: Array<string>;
    /**
     *
     * @type {SystemProfileSap}
     * @memberof SystemProfile
     */
    'sap'?: SystemProfileSap;
    /**
     * Indicates if SAP is installed on the system
     * @type {boolean}
     * @memberof SystemProfile
     */
    'sap_system'?: boolean;
    /**
     *
     * @type {Set<string>}
     * @memberof SystemProfile
     */
    'sap_sids'?: Set<string>;
    /**
     * The instance number of the SAP HANA system (a two-digit number between 00 and 99)
     * @type {string}
     * @memberof SystemProfile
     */
    'sap_instance_number'?: string;
    /**
     * The version of the SAP HANA lifecycle management program
     * @type {string}
     * @memberof SystemProfile
     */
    'sap_version'?: string;
    /**
     * Current profile resulting from command tuned-adm active
     * @type {string}
     * @memberof SystemProfile
     */
    'tuned_profile'?: string;
    /**
     * The current SELinux mode, either enforcing, permissive, or disabled
     * @type {string}
     * @memberof SystemProfile
     */
    'selinux_current_mode'?: SystemProfileSelinuxCurrentModeEnum;
    /**
     * The SELinux mode provided in the config file
     * @type {string}
     * @memberof SystemProfile
     */
    'selinux_config_file'?: string;
    /**
     * Indicates whether the host is part of a marketplace install from AWS, Azure, etc.
     * @type {boolean}
     * @memberof SystemProfile
     */
    'is_marketplace'?: boolean;
    /**
     * Indicates the type of host.
     * @type {string}
     * @memberof SystemProfile
     */
    'host_type'?: SystemProfileHostTypeEnum;
    /**
     * Indicates the greenboot status of an edge device.
     * @type {string}
     * @memberof SystemProfile
     */
    'greenboot_status'?: SystemProfileGreenbootStatusEnum;
    /**
     * Indicates whether greenboot detected a rolled back update on an edge device.
     * @type {boolean}
     * @memberof SystemProfile
     */
    'greenboot_fallback_detected'?: boolean;
    /**
     * The list of deployments on the system as reported by rpm-ostree status --json
     * @type {Array<SystemProfileRpmOstreeDeploymentsInner>}
     * @memberof SystemProfile
     */
    'rpm_ostree_deployments'?: Array<SystemProfileRpmOstreeDeploymentsInner>;
    /**
     *
     * @type {SystemProfileRhsm}
     * @memberof SystemProfile
     */
    'rhsm'?: SystemProfileRhsm;
    /**
     *
     * @type {SystemProfileSystemPurpose}
     * @memberof SystemProfile
     */
    'system_purpose'?: SystemProfileSystemPurpose;
    /**
     *
     * @type {SystemProfileAnsible}
     * @memberof SystemProfile
     */
    'ansible'?: SystemProfileAnsible;
    /**
     *
     * @type {SystemProfileIntersystems}
     * @memberof SystemProfile
     */
    'intersystems'?: SystemProfileIntersystems;
    /**
     *
     * @type {SystemProfileMssql}
     * @memberof SystemProfile
     */
    'mssql'?: SystemProfileMssql;
    /**
     * System update method
     * @type {string}
     * @memberof SystemProfile
     */
    'system_update_method'?: SystemProfileSystemUpdateMethodEnum;
    /**
     * Hypervisor host identity (subscription manager id)
     * @type {string}
     * @memberof SystemProfile
     */
    'virtual_host_uuid'?: string;
    /**
     *
     * @type {SystemProfileBootcStatus}
     * @memberof SystemProfile
     */
    'bootc_status'?: SystemProfileBootcStatus;
    /**
     *
     * @type {SystemProfileConversions}
     * @memberof SystemProfile
     */
    'conversions'?: SystemProfileConversions;
    /**
     *
     * @type {SystemProfileRhelAi}
     * @memberof SystemProfile
     */
    'rhel_ai'?: SystemProfileRhelAi;
    /**
     *
     * @type {SystemProfileThirdPartyServices}
     * @memberof SystemProfile
     */
    'third_party_services'?: SystemProfileThirdPartyServices;
    /**
     *
     * @type {SystemProfileImageBuilder}
     * @memberof SystemProfile
     */
    'image_builder'?: SystemProfileImageBuilder;
    /**
     *
     * @type {SystemProfileWorkloads}
     * @memberof SystemProfile
     */
    'workloads'?: SystemProfileWorkloads;
}

export const SystemProfileSelinuxCurrentModeEnum = {
    Enforcing: 'enforcing',
    Permissive: 'permissive',
    Disabled: 'disabled'
} as const;

export type SystemProfileSelinuxCurrentModeEnum = typeof SystemProfileSelinuxCurrentModeEnum[keyof typeof SystemProfileSelinuxCurrentModeEnum];
export const SystemProfileHostTypeEnum = {
    Edge: 'edge',
    Cluster: 'cluster',
    Conventional: 'conventional'
} as const;

export type SystemProfileHostTypeEnum = typeof SystemProfileHostTypeEnum[keyof typeof SystemProfileHostTypeEnum];
export const SystemProfileGreenbootStatusEnum = {
    Red: 'red',
    Green: 'green'
} as const;

export type SystemProfileGreenbootStatusEnum = typeof SystemProfileGreenbootStatusEnum[keyof typeof SystemProfileGreenbootStatusEnum];
export const SystemProfileSystemUpdateMethodEnum = {
    Dnf: 'dnf',
    RpmOstree: 'rpm-ostree',
    Yum: 'yum',
    Bootc: 'bootc'
} as const;

export type SystemProfileSystemUpdateMethodEnum = typeof SystemProfileSystemUpdateMethodEnum[keyof typeof SystemProfileSystemUpdateMethodEnum];

/**
 * Object containing data specific to Ansible Automation Platform
 * @export
 * @interface SystemProfileAnsible
 */
export interface SystemProfileAnsible {
    /**
     * The installed ansible-tower or automation-controller RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'controller_version'?: string;
    /**
     * The installed automation-hub RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'hub_version'?: string;
    /**
     * The installed catalog-worker RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'catalog_worker_version'?: string;
    /**
     * The installed SSO RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'sso_version'?: string;
    /**
     * The installed receptor RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'receptor_version'?: string;
    /**
     * The installed ansible-runner RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'runner_version'?: string;
    /**
     * The installed automation-eda-controller RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'eda_controller_version'?: string;
    /**
     * The installed automation-gateway RPM version
     * @type {string}
     * @memberof SystemProfileAnsible
     */
    'gateway_version'?: string;
    /**
     *
     * @type {Array<SystemProfileContainer>}
     * @memberof SystemProfileAnsible
     */
    'containers'?: Array<SystemProfileContainer>;
}
/**
 * Object containing image data from command bootc status
 * @export
 * @interface SystemProfileBootcStatus
 */
export interface SystemProfileBootcStatus {
    /**
     *
     * @type {SystemProfileBootcStatusBooted}
     * @memberof SystemProfileBootcStatus
     */
    'booted'?: SystemProfileBootcStatusBooted;
    /**
     *
     * @type {SystemProfileBootcStatusBooted}
     * @memberof SystemProfileBootcStatus
     */
    'rollback'?: SystemProfileBootcStatusBooted;
    /**
     *
     * @type {SystemProfileBootcStatusBooted}
     * @memberof SystemProfileBootcStatus
     */
    'staged'?: SystemProfileBootcStatusBooted;
}
/**
 *
 * @export
 * @interface SystemProfileBootcStatusBooted
 */
export interface SystemProfileBootcStatusBooted {
    /**
     * Name of the image
     * @type {string}
     * @memberof SystemProfileBootcStatusBooted
     */
    'image'?: string;
    /**
     * Digest of the image
     * @type {string}
     * @memberof SystemProfileBootcStatusBooted
     */
    'image_digest'?: string;
    /**
     * Name of the image
     * @type {string}
     * @memberof SystemProfileBootcStatusBooted
     */
    'cached_image'?: string;
    /**
     * Digest of the image
     * @type {string}
     * @memberof SystemProfileBootcStatusBooted
     */
    'cached_image_digest'?: string;
}
/**
 * Structure of the output of the host system profile query
 * @export
 * @interface SystemProfileByHostOut
 */
export interface SystemProfileByHostOut {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof SystemProfileByHostOut
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof SystemProfileByHostOut
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof SystemProfileByHostOut
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof SystemProfileByHostOut
     */
    'total': number | null;
    /**
     * Actual host search query result entries.
     * @type {Array<HostSystemProfileOut>}
     * @memberof SystemProfileByHostOut
     */
    'results': Array<HostSystemProfileOut>;
}
/**
 * A container on the system
 * @export
 * @interface SystemProfileContainer
 */
export interface SystemProfileContainer {
    /**
     *
     * @type {string}
     * @memberof SystemProfileContainer
     */
    'name'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfileContainer
     */
    'image'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfileContainer
     */
    'state'?: string;
}
/**
 * Object containing information about 3rd party migration on instances
 * @export
 * @interface SystemProfileConversions
 */
export interface SystemProfileConversions {
    /**
     * Whether the conversion activity has been done or not
     * @type {boolean}
     * @memberof SystemProfileConversions
     */
    'activity'?: boolean;
}
/**
 * Representation of one mounted device
 * @export
 * @interface SystemProfileDiskDevice
 */
export interface SystemProfileDiskDevice {
    /**
     *
     * @type {string}
     * @memberof SystemProfileDiskDevice
     */
    'device'?: string;
    /**
     * User-defined mount label
     * @type {string}
     * @memberof SystemProfileDiskDevice
     */
    'label'?: string;
    /**
     * An arbitrary object that allows any additional properties.
     * @type {{ [key: string]: any; }}
     * @memberof SystemProfileDiskDevice
     */
    'options'?: { [key: string]: any; };
    /**
     * The mount point
     * @type {string}
     * @memberof SystemProfileDiskDevice
     */
    'mount_point'?: string;
    /**
     * The mount type
     * @type {string}
     * @memberof SystemProfileDiskDevice
     */
    'type'?: string;
}
/**
 * Representation of one DNF module
 * @export
 * @interface SystemProfileDnfModule
 */
export interface SystemProfileDnfModule {
    /**
     *
     * @type {string}
     * @memberof SystemProfileDnfModule
     */
    'name'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfileDnfModule
     */
    'stream'?: string;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfileDnfModule
     */
    'status'?: Array<SystemProfileDnfModuleStatusEnum>;
}

export const SystemProfileDnfModuleStatusEnum = {
    Default: 'default',
    Enabled: 'enabled',
    Installed: 'installed'
} as const;

export type SystemProfileDnfModuleStatusEnum = typeof SystemProfileDnfModuleStatusEnum[keyof typeof SystemProfileDnfModuleStatusEnum];

/**
 * Object containing image builder facts
 * @export
 * @interface SystemProfileImageBuilder
 */
export interface SystemProfileImageBuilder {
    /**
     * The blueprint used to build the image deployed on this host
     * @type {string}
     * @memberof SystemProfileImageBuilder
     */
    'blueprint_id'?: string;
    /**
     * The compliance policy that was used and applied during the image build
     * @type {string}
     * @memberof SystemProfileImageBuilder
     */
    'compliance_policy_id'?: string;
    /**
     * The profile that was applied during the image build on which the compliance policy was based
     * @type {string}
     * @memberof SystemProfileImageBuilder
     */
    'compliance_profile_id'?: string;
}
/**
 * Representation of one installed product
 * @export
 * @interface SystemProfileInstalledProduct
 */
export interface SystemProfileInstalledProduct {
    /**
     *
     * @type {string}
     * @memberof SystemProfileInstalledProduct
     */
    'name'?: string;
    /**
     * The product ID
     * @type {string}
     * @memberof SystemProfileInstalledProduct
     */
    'id'?: string;
    /**
     * Subscription status for product
     * @type {string}
     * @memberof SystemProfileInstalledProduct
     */
    'status'?: string;
}
/**
 * The info for an InterSystems instance running on the system
 * @export
 * @interface SystemProfileInterSystemsRunningInstance
 */
export interface SystemProfileInterSystemsRunningInstance {
    /**
     * The name of the instance
     * @type {string}
     * @memberof SystemProfileInterSystemsRunningInstance
     */
    'instance_name'?: string;
    /**
     * The product of the instance
     * @type {string}
     * @memberof SystemProfileInterSystemsRunningInstance
     */
    'product'?: string;
    /**
     * The version of the instance
     * @type {string}
     * @memberof SystemProfileInterSystemsRunningInstance
     */
    'version'?: string;
}
/**
 * Object containing data specific to InterSystems workload
 * @export
 * @interface SystemProfileIntersystems
 */
export interface SystemProfileIntersystems {
    /**
     * Indicates if InterSystems is installed on the system
     * @type {boolean}
     * @memberof SystemProfileIntersystems
     */
    'is_intersystems'?: boolean;
    /**
     *
     * @type {Array<SystemProfileInterSystemsRunningInstance>}
     * @memberof SystemProfileIntersystems
     */
    'running_instances'?: Array<SystemProfileInterSystemsRunningInstance>;
}
/**
 * Object containing data specific to the MS SQL workload
 * @export
 * @interface SystemProfileMssql
 */
export interface SystemProfileMssql {
    /**
     * MSSQL version number
     * @type {string}
     * @memberof SystemProfileMssql
     */
    'version'?: string;
}
/**
 * Representation of one network interface
 * @export
 * @interface SystemProfileNetworkInterface
 */
export interface SystemProfileNetworkInterface {
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfileNetworkInterface
     */
    'ipv4_addresses'?: Array<string>;
    /**
     *
     * @type {Array<string>}
     * @memberof SystemProfileNetworkInterface
     */
    'ipv6_addresses'?: Array<string>;
    /**
     * MTU (Maximum transmission unit)
     * @type {number}
     * @memberof SystemProfileNetworkInterface
     */
    'mtu'?: number;
    /**
     * MAC address (with or without colons)
     * @type {string}
     * @memberof SystemProfileNetworkInterface
     */
    'mac_address'?: string;
    /**
     * Name of interface
     * @type {string}
     * @memberof SystemProfileNetworkInterface
     */
    'name'?: string;
    /**
     * Interface state (UP, DOWN, UNKNOWN)
     * @type {string}
     * @memberof SystemProfileNetworkInterface
     */
    'state'?: string;
    /**
     * Interface type (ether, loopback)
     * @type {string}
     * @memberof SystemProfileNetworkInterface
     */
    'type'?: string;
}
/**
 * Object for OS details. Supports range operations
 * @export
 * @interface SystemProfileOperatingSystem
 */
export interface SystemProfileOperatingSystem {
    /**
     * Major release of OS (aka the x version)
     * @type {number}
     * @memberof SystemProfileOperatingSystem
     */
    'major': number;
    /**
     * Minor release of OS (aka the y version)
     * @type {number}
     * @memberof SystemProfileOperatingSystem
     */
    'minor': number;
    /**
     * Name of the distro/os
     * @type {string}
     * @memberof SystemProfileOperatingSystem
     */
    'name': SystemProfileOperatingSystemNameEnum;
}

export const SystemProfileOperatingSystemNameEnum = {
    Rhel: 'RHEL',
    CentOs: 'CentOS',
    CentOsLinux: 'CentOS Linux'
} as const;

export type SystemProfileOperatingSystemNameEnum = typeof SystemProfileOperatingSystemNameEnum[keyof typeof SystemProfileOperatingSystemNameEnum];

/**
 *
 * @export
 * @interface SystemProfileOperatingSystemOut
 */
export interface SystemProfileOperatingSystemOut {
    /**
     * Total number of items
     * @type {number}
     * @memberof SystemProfileOperatingSystemOut
     */
    'total'?: number | null;
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof SystemProfileOperatingSystemOut
     */
    'count'?: number;
    /**
     * The page number
     * @type {number}
     * @memberof SystemProfileOperatingSystemOut
     */
    'page'?: number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof SystemProfileOperatingSystemOut
     */
    'per_page'?: number;
    /**
     * The list of operating_system values on the account
     * @type {Array<SystemProfileOperatingSystemOutResultsInner>}
     * @memberof SystemProfileOperatingSystemOut
     */
    'results'?: Array<SystemProfileOperatingSystemOutResultsInner>;
}
/**
 *
 * @export
 * @interface SystemProfileOperatingSystemOutResultsInner
 */
export interface SystemProfileOperatingSystemOutResultsInner {
    /**
     *
     * @type {SystemProfileOperatingSystemOutResultsInnerValue}
     * @memberof SystemProfileOperatingSystemOutResultsInner
     */
    'value'?: SystemProfileOperatingSystemOutResultsInnerValue;
    /**
     *
     * @type {number}
     * @memberof SystemProfileOperatingSystemOutResultsInner
     */
    'count'?: number;
}
/**
 *
 * @export
 * @interface SystemProfileOperatingSystemOutResultsInnerValue
 */
export interface SystemProfileOperatingSystemOutResultsInnerValue {
    /**
     *
     * @type {string}
     * @memberof SystemProfileOperatingSystemOutResultsInnerValue
     */
    'name'?: string;
    /**
     *
     * @type {number}
     * @memberof SystemProfileOperatingSystemOutResultsInnerValue
     */
    'major'?: number | null;
    /**
     *
     * @type {number}
     * @memberof SystemProfileOperatingSystemOutResultsInnerValue
     */
    'minor'?: number | null;
}
/**
 * Object containing information about RHEL AI
 * @export
 * @interface SystemProfileRhelAi
 */
export interface SystemProfileRhelAi {
    /**
     * RHEL AI VARIANT
     * @type {string}
     * @memberof SystemProfileRhelAi
     */
    'variant'?: string;
    /**
     * RHEL AI VERSION ID
     * @type {string}
     * @memberof SystemProfileRhelAi
     */
    'rhel_ai_version_id'?: string;
    /**
     * Model name of AMD GPUs
     * @type {Array<string>}
     * @memberof SystemProfileRhelAi
     */
    'amd_gpu_models'?: Array<string>;
    /**
     * Model name of Intel Gaudi HPUs
     * @type {Array<string>}
     * @memberof SystemProfileRhelAi
     */
    'intel_gaudi_hpu_models'?: Array<string>;
    /**
     * Model name of Nvidia GPUs in the GPU index order
     * @type {Array<string>}
     * @memberof SystemProfileRhelAi
     */
    'nvidia_gpu_models'?: Array<string>;
}
/**
 * Object for subscription-manager details
 * @export
 * @interface SystemProfileRhsm
 */
export interface SystemProfileRhsm {
    /**
     * System release set by subscription-manager
     * @type {string}
     * @memberof SystemProfileRhsm
     */
    'version'?: string;
    /**
     * Environments (\"content templates\") the system is subscribed to.
     * @type {Array<string>}
     * @memberof SystemProfileRhsm
     */
    'environment_ids'?: Array<string>;
}
/**
 * Limited deployment information from systems managed by rpm-ostree as reported by rpm-ostree status --json
 * @export
 * @interface SystemProfileRpmOstreeDeploymentsInner
 */
export interface SystemProfileRpmOstreeDeploymentsInner {
    /**
     * ID of the deployment
     * @type {string}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'id': string;
    /**
     * The checksum / commit of the deployment
     * @type {string}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'checksum': string;
    /**
     * The origin repo from which the commit was installed
     * @type {string}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'origin': string;
    /**
     * The operating system name
     * @type {string}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'osname': string;
    /**
     * The version of the deployment
     * @type {string}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'version'?: string;
    /**
     * Whether the deployment is currently booted
     * @type {boolean}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'booted': boolean;
    /**
     * Whether the deployment is currently pinned
     * @type {boolean}
     * @memberof SystemProfileRpmOstreeDeploymentsInner
     */
    'pinned': boolean;
}
/**
 * Object containing data specific to the SAP workload
 * @export
 * @interface SystemProfileSap
 */
export interface SystemProfileSap {
    /**
     * Indicates if SAP is installed on the system
     * @type {boolean}
     * @memberof SystemProfileSap
     */
    'sap_system'?: boolean;
    /**
     *
     * @type {Set<string>}
     * @memberof SystemProfileSap
     */
    'sids'?: Set<string>;
    /**
     * The instance number of the SAP HANA system (a two-digit number between 00 and 99)
     * @type {string}
     * @memberof SystemProfileSap
     */
    'instance_number'?: string;
    /**
     * The version of the SAP HANA lifecycle management program
     * @type {string}
     * @memberof SystemProfileSap
     */
    'version'?: string;
}
/**
 *
 * @export
 * @interface SystemProfileSapSystemOut
 */
export interface SystemProfileSapSystemOut {
    /**
     * Total number of items
     * @type {number}
     * @memberof SystemProfileSapSystemOut
     */
    'total'?: number | null;
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof SystemProfileSapSystemOut
     */
    'count'?: number;
    /**
     * The page number
     * @type {number}
     * @memberof SystemProfileSapSystemOut
     */
    'page'?: number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof SystemProfileSapSystemOut
     */
    'per_page'?: number;
    /**
     * The list of sap_system values on the account
     * @type {Array<SystemProfileSapSystemOutResultsInner>}
     * @memberof SystemProfileSapSystemOut
     */
    'results'?: Array<SystemProfileSapSystemOutResultsInner>;
}
/**
 *
 * @export
 * @interface SystemProfileSapSystemOutResultsInner
 */
export interface SystemProfileSapSystemOutResultsInner {
    /**
     *
     * @type {SystemProfileSapSystemOutResultsInnerValue}
     * @memberof SystemProfileSapSystemOutResultsInner
     */
    'value'?: SystemProfileSapSystemOutResultsInnerValue;
    /**
     *
     * @type {number}
     * @memberof SystemProfileSapSystemOutResultsInner
     */
    'count'?: number;
}
/**
 * @type SystemProfileSapSystemOutResultsInnerValue
 * @export
 */
export type SystemProfileSapSystemOutResultsInnerValue = boolean | string;

/**
 * Object for system purpose information
 * @export
 * @interface SystemProfileSystemPurpose
 */
export interface SystemProfileSystemPurpose {
    /**
     * The intended usage of the system
     * @type {string}
     * @memberof SystemProfileSystemPurpose
     */
    'usage'?: string;
    /**
     * The intended role of the system
     * @type {string}
     * @memberof SystemProfileSystemPurpose
     */
    'role'?: string;
    /**
     * The intended SLA of the system
     * @type {string}
     * @memberof SystemProfileSystemPurpose
     */
    'sla'?: string;
}
/**
 * Object for whole system systemd state, as reported by systemctl status --all
 * @export
 * @interface SystemProfileSystemd
 */
export interface SystemProfileSystemd {
    /**
     * The state of the systemd subsystem
     * @type {string}
     * @memberof SystemProfileSystemd
     */
    'state': SystemProfileSystemdStateEnum;
    /**
     * The number of jobs jobs_queued
     * @type {number}
     * @memberof SystemProfileSystemd
     */
    'jobs_queued': number;
    /**
     * The number of jobs failed
     * @type {number}
     * @memberof SystemProfileSystemd
     */
    'failed': number;
    /**
     * List of all failed jobs.
     * @type {Array<string>}
     * @memberof SystemProfileSystemd
     */
    'failed_services'?: Array<string>;
}

export const SystemProfileSystemdStateEnum = {
    Initializing: 'initializing',
    Starting: 'starting',
    Running: 'running',
    Degraded: 'degraded',
    Maintenance: 'maintenance',
    Stopping: 'stopping'
} as const;

export type SystemProfileSystemdStateEnum = typeof SystemProfileSystemdStateEnum[keyof typeof SystemProfileSystemdStateEnum];

/**
 * Object containing information about system facts of third party services
 * @export
 * @interface SystemProfileThirdPartyServices
 */
export interface SystemProfileThirdPartyServices {
    /**
     *
     * @type {SystemProfileThirdPartyServicesCrowdstrike}
     * @memberof SystemProfileThirdPartyServices
     */
    'crowdstrike'?: SystemProfileThirdPartyServicesCrowdstrike;
}
/**
 * Object containing information about CrowdStrike system facts
 * @export
 * @interface SystemProfileThirdPartyServicesCrowdstrike
 */
export interface SystemProfileThirdPartyServicesCrowdstrike {
    /**
     * CrowdStrike Falcon Agent ID
     * @type {string}
     * @memberof SystemProfileThirdPartyServicesCrowdstrike
     */
    'falcon_aid'?: string;
    /**
     * CrowdStrike Falcon Sensor backend
     * @type {string}
     * @memberof SystemProfileThirdPartyServicesCrowdstrike
     */
    'falcon_backend'?: string;
    /**
     * CrowdStrike running Falcon Sensor version
     * @type {string}
     * @memberof SystemProfileThirdPartyServicesCrowdstrike
     */
    'falcon_version'?: string;
}
/**
 * Object containing information about system workloads
 * @export
 * @interface SystemProfileWorkloads
 */
export interface SystemProfileWorkloads {
    /**
     *
     * @type {SystemProfileAnsible}
     * @memberof SystemProfileWorkloads
     */
    'ansible'?: SystemProfileAnsible;
    /**
     *
     * @type {SystemProfileThirdPartyServicesCrowdstrike}
     * @memberof SystemProfileWorkloads
     */
    'crowdstrike'?: SystemProfileThirdPartyServicesCrowdstrike;
    /**
     *
     * @type {SystemProfileWorkloadsIbmDb2}
     * @memberof SystemProfileWorkloads
     */
    'ibm_db2'?: SystemProfileWorkloadsIbmDb2;
    /**
     *
     * @type {SystemProfileIntersystems}
     * @memberof SystemProfileWorkloads
     */
    'intersystems'?: SystemProfileIntersystems;
    /**
     *
     * @type {SystemProfileMssql}
     * @memberof SystemProfileWorkloads
     */
    'mssql'?: SystemProfileMssql;
    /**
     *
     * @type {SystemProfileWorkloadsOracleDb}
     * @memberof SystemProfileWorkloads
     */
    'oracle_db'?: SystemProfileWorkloadsOracleDb;
    /**
     *
     * @type {SystemProfileWorkloadsRhelAi}
     * @memberof SystemProfileWorkloads
     */
    'rhel_ai'?: SystemProfileWorkloadsRhelAi;
    /**
     *
     * @type {SystemProfileWorkloadsSatellite}
     * @memberof SystemProfileWorkloads
     */
    'satellite'?: SystemProfileWorkloadsSatellite;
    /**
     *
     * @type {SystemProfileSap}
     * @memberof SystemProfileWorkloads
     */
    'sap'?: SystemProfileSap;
}
/**
 * Object containing data specific to the IBM DB2 workload
 * @export
 * @interface SystemProfileWorkloadsIbmDb2
 */
export interface SystemProfileWorkloadsIbmDb2 {
    /**
     * Indicates if IBM DB2 is running on the system
     * @type {boolean}
     * @memberof SystemProfileWorkloadsIbmDb2
     */
    'is_running'?: boolean;
}
/**
 * Object containing data specific to the Oracle DB workload
 * @export
 * @interface SystemProfileWorkloadsOracleDb
 */
export interface SystemProfileWorkloadsOracleDb {
    /**
     * Indicates if Oracle DB is running on the system
     * @type {boolean}
     * @memberof SystemProfileWorkloadsOracleDb
     */
    'is_running'?: boolean;
}
/**
 * Object containing information about RHEL AI
 * @export
 * @interface SystemProfileWorkloadsRhelAi
 */
export interface SystemProfileWorkloadsRhelAi {
    /**
     * RHEL AI VARIANT
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAi
     */
    'variant'?: string;
    /**
     * RHEL AI VERSION ID
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAi
     */
    'rhel_ai_version_id'?: string;
    /**
     * The list of GPU models on the host
     * @type {Array<SystemProfileWorkloadsRhelAiGpuModelsInner>}
     * @memberof SystemProfileWorkloadsRhelAi
     */
    'gpu_models'?: Array<SystemProfileWorkloadsRhelAiGpuModelsInner>;
    /**
     * The list of AI models available on the host
     * @type {Array<string>}
     * @memberof SystemProfileWorkloadsRhelAi
     */
    'ai_models'?: Array<string>;
    /**
     * The free storage available on the host
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAi
     */
    'free_disk_storage'?: string;
}
/**
 * Object containing data specific to a GPU model
 * @export
 * @interface SystemProfileWorkloadsRhelAiGpuModelsInner
 */
export interface SystemProfileWorkloadsRhelAiGpuModelsInner {
    /**
     * The name of GPU model
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAiGpuModelsInner
     */
    'name'?: string;
    /**
     * The vendor of GPU model
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAiGpuModelsInner
     */
    'vendor'?: string;
    /**
     * The memory of GPU model
     * @type {string}
     * @memberof SystemProfileWorkloadsRhelAiGpuModelsInner
     */
    'memory'?: string;
    /**
     * The count of this specific GPU model
     * @type {number}
     * @memberof SystemProfileWorkloadsRhelAiGpuModelsInner
     */
    'count'?: number;
}
/**
 * Object containing data specific to the Red Hat Satellite workload
 * @export
 * @interface SystemProfileWorkloadsSatellite
 */
export interface SystemProfileWorkloadsSatellite {
    /**
     * Whether this system is a Satellite Server or Capsule
     * @type {string}
     * @memberof SystemProfileWorkloadsSatellite
     */
    'type'?: SystemProfileWorkloadsSatelliteTypeEnum;
    /**
     * The installed satellite or satellite-capsule RPM version
     * @type {string}
     * @memberof SystemProfileWorkloadsSatellite
     */
    'version'?: string;
    /**
     * The installed foremanctl RPM version
     * @type {string}
     * @memberof SystemProfileWorkloadsSatellite
     */
    'foremanctl_version'?: string;
    /**
     *
     * @type {Array<SystemProfileContainer>}
     * @memberof SystemProfileWorkloadsSatellite
     */
    'containers'?: Array<SystemProfileContainer>;
}

export const SystemProfileWorkloadsSatelliteTypeEnum = {
    Server: 'server',
    Capsule: 'capsule'
} as const;

export type SystemProfileWorkloadsSatelliteTypeEnum = typeof SystemProfileWorkloadsSatelliteTypeEnum[keyof typeof SystemProfileWorkloadsSatelliteTypeEnum];

/**
 * Representation of one yum repository
 * @export
 * @interface SystemProfileYumRepo
 */
export interface SystemProfileYumRepo {
    /**
     *
     * @type {string}
     * @memberof SystemProfileYumRepo
     */
    'id'?: string;
    /**
     *
     * @type {string}
     * @memberof SystemProfileYumRepo
     */
    'name'?: string;
    /**
     *
     * @type {boolean}
     * @memberof SystemProfileYumRepo
     */
    'gpgcheck'?: boolean;
    /**
     *
     * @type {boolean}
     * @memberof SystemProfileYumRepo
     */
    'enabled'?: boolean;
    /**
     *
     * @type {string}
     * @memberof SystemProfileYumRepo
     */
    'base_url'?: string;
    /**
     * URL of a mirrorlist for the repository
     * @type {string}
     * @memberof SystemProfileYumRepo
     */
    'mirrorlist'?: string;
}
/**
 *
 * @export
 * @interface TagCountOut
 */
export interface TagCountOut {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof TagCountOut
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof TagCountOut
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof TagCountOut
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof TagCountOut
     */
    'total': number | null;
    /**
     * The list of tags on the systems
     * @type {{ [key: string]: number; }}
     * @memberof TagCountOut
     */
    'results'?: { [key: string]: number; };
}
/**
 *
 * @export
 * @interface TagsOut
 */
export interface TagsOut {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof TagsOut
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof TagsOut
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof TagsOut
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof TagsOut
     */
    'total': number | null;
    /**
     * The list of tags on the systems
     * @type {{ [key: string]: Array<StructuredTag>; }}
     * @memberof TagsOut
     */
    'results'?: { [key: string]: Array<StructuredTag>; };
}
/**
 * Configuration for a single column in a view.
 * @export
 * @interface ViewColumnConfig
 */
export interface ViewColumnConfig {
    /**
     * The column key identifier. Core fields use bare names (e.g. \"display_name\", \"last_check_in\"). App fields use colon-delimited format (e.g. \"compliance:last_scan\", \"advisor:recommendations\"). Tag columns use a \"tag:\" prefix plus the namespace/key identity (e.g. \"tag:insights-client/env\", \"tag:owner\"). Core and app keys are validated server-side against the field registry. A tag column is accepted when the identity is non-empty.
     * @type {string}
     * @memberof ViewColumnConfig
     */
    'key': string;
    /**
     * Whether the column is visible. Omitted or true means shown. False is used for a tag column the user added and then unchecked. Hidden service columns are omitted from the list instead.
     * @type {boolean}
     * @memberof ViewColumnConfig
     */
    'shown'?: boolean;
}
/**
 * The full visual configuration for an inventory view, including column layout, sort order, and active filters.
 * @export
 * @interface ViewConfiguration
 */
export interface ViewConfiguration {
    /**
     * Ordered list of column configurations.
     * @type {Array<ViewColumnConfig>}
     * @memberof ViewConfiguration
     */
    'columns': Array<ViewColumnConfig>;
    /**
     *
     * @type {ViewSortConfig}
     * @memberof ViewConfiguration
     */
    'sort'?: ViewSortConfig;
    /**
     *
     * @type {ViewConfigurationFilters}
     * @memberof ViewConfiguration
     */
    'filters'?: ViewConfigurationFilters;
}
/**
 * Active filter criteria for this view. Top-level keys are filter namespaces: app names (e.g. vulnerability, patch), system_profile, or host (for host-level query parameters). Each namespace value is a nested object. system_profile filters may be deeply nested (e.g. operating_system.RHEL.version). The reserved \"host\" key holds host-level query parameters (staleness, tags, etc.) that the frontend replays as /hosts query params. Validated server-side.
 * @export
 * @interface ViewConfigurationFilters
 */
export interface ViewConfigurationFilters {
    [key: string]: any;

    /**
     *
     * @type {HostFilters}
     * @memberof ViewConfigurationFilters
     */
    'host'?: HostFilters;
}
/**
 * Data required to create a new inventory view.
 * @export
 * @interface ViewIn
 */
export interface ViewIn {
    /**
     * The display name for the view. Must contain only letters, numbers, spaces, hyphens, underscores, periods, and apostrophes, and include at least one letter or number.
     * @type {string}
     * @memberof ViewIn
     */
    'name': string;
    /**
     * An optional description of the view.
     * @type {string}
     * @memberof ViewIn
     */
    'description'?: string | null;
    /**
     *
     * @type {ViewConfiguration}
     * @memberof ViewIn
     */
    'configuration': ViewConfiguration;
    /**
     * If true, the view is visible to all users in the organization. If false, only the creator can see it.
     * @type {boolean}
     * @memberof ViewIn
     */
    'org_wide'?: boolean;
}
/**
 * Full representation of an inventory view returned by the API.
 * @export
 * @interface ViewOut
 */
export interface ViewOut {
    /**
     * The unique identifier of the view.
     * @type {string}
     * @memberof ViewOut
     */
    'id': string;
    /**
     * The organization ID that owns the view. null for system views.
     * @type {string}
     * @memberof ViewOut
     */
    'org_id'?: string | null;
    /**
     * The display name for the view.
     * @type {string}
     * @memberof ViewOut
     */
    'name': string;
    /**
     * An optional description of the view.
     * @type {string}
     * @memberof ViewOut
     */
    'description'?: string | null;
    /**
     *
     * @type {ViewConfiguration}
     * @memberof ViewOut
     */
    'configuration': ViewConfiguration;
    /**
     * Whether the view is visible to the entire organization.
     * @type {boolean}
     * @memberof ViewOut
     */
    'org_wide': boolean;
    /**
     * True if this is a read-only system view (Red Hat preset). System views cannot be updated or deleted, but can be cloned.
     * @type {boolean}
     * @memberof ViewOut
     */
    'is_system_view': boolean;
    /**
     * True if the requesting user is the creator of this view. Only the owner can update or delete a view.
     * @type {boolean}
     * @memberof ViewOut
     */
    'is_owner': boolean;
    /**
     * The user_id of the view creator.
     * @type {string}
     * @memberof ViewOut
     */
    'created_by'?: string | null;
    /**
     * Timestamp when the view was created.
     * @type {string}
     * @memberof ViewOut
     */
    'created_at': string;
    /**
     * Timestamp when the view was last updated.
     * @type {string}
     * @memberof ViewOut
     */
    'updated_at': string;
}
/**
 * Data for updating an existing inventory view. All fields are optional.
 * @export
 * @interface ViewPatch
 */
export interface ViewPatch {
    /**
     * The display name for the view. Must contain only letters, numbers, spaces, hyphens, underscores, periods, and apostrophes, and include at least one letter or number.
     * @type {string}
     * @memberof ViewPatch
     */
    'name'?: string;
    /**
     * An optional description of the view.
     * @type {string}
     * @memberof ViewPatch
     */
    'description'?: string | null;
    /**
     *
     * @type {ViewConfiguration}
     * @memberof ViewPatch
     */
    'configuration'?: ViewConfiguration;
    /**
     * If true, the view is visible to all users in the organization. If false, only the creator can see it.
     * @type {boolean}
     * @memberof ViewPatch
     */
    'org_wide'?: boolean;
}
/**
 * Sort configuration for a view.
 * @export
 * @interface ViewSortConfig
 */
export interface ViewSortConfig {
    /**
     * The column key to sort by.
     * @type {string}
     * @memberof ViewSortConfig
     */
    'key': string;
    /**
     * The sort direction.
     * @type {string}
     * @memberof ViewSortConfig
     */
    'direction'?: ViewSortConfigDirectionEnum;
}

export const ViewSortConfigDirectionEnum = {
    Asc: 'asc',
    Desc: 'desc'
} as const;

export type ViewSortConfigDirectionEnum = typeof ViewSortConfigDirectionEnum[keyof typeof ViewSortConfigDirectionEnum];

/**
 * A paginated list of inventory views.
 * @export
 * @interface ViewsListOut
 */
export interface ViewsListOut {
    /**
     * The number of items on the current page
     * @type {number}
     * @memberof ViewsListOut
     */
    'count': number;
    /**
     * The page number
     * @type {number}
     * @memberof ViewsListOut
     */
    'page': number;
    /**
     * The number of items to return per page
     * @type {number}
     * @memberof ViewsListOut
     */
    'per_page': number;
    /**
     * Total number of items
     * @type {number}
     * @memberof ViewsListOut
     */
    'total': number | null;
    /**
     * The UUID of the user\'s current default view. This is the view that should be loaded automatically on page open. Falls back to the \"All systems\" system view if no preference is set.
     * @type {string}
     * @memberof ViewsListOut
     */
    'default_view_id': string;
    /**
     * List of inventory views.
     * @type {Array<ViewOut>}
     * @memberof ViewsListOut
     */
    'results': Array<ViewOut>;
}
/**
 *
 * @export
 * @interface VulnerabilityAppData
 */
export interface VulnerabilityAppData {
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'total_cves'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'critical_cves'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'important_cves'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'moderate_cves'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'low_cves'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'cves_with_security_rules'?: number | null;
    /**
     *
     * @type {number}
     * @memberof VulnerabilityAppData
     */
    'cves_with_known_exploits'?: number | null;
}
