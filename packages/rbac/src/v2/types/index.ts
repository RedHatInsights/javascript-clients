/**
 *
 * @export
 * @interface AuditLog
 */
export interface AuditLog {
    /**
     * Timestamp of when the audited action occurred
     * @type {string}
     * @memberof AuditLog
     */
    'created'?: string;
    /**
     * Username of the principal that performed the action
     * @type {string}
     * @memberof AuditLog
     */
    'principal_username'?: string;
    /**
     * Human readable description of the audited action
     * @type {string}
     * @memberof AuditLog
     */
    'description'?: string;
    /**
     *
     * @type {AuditLogResourceType}
     * @memberof AuditLog
     */
    'resource_type'?: AuditLogResourceType;
    /**
     *
     * @type {string}
     * @memberof AuditLog
     */
    'resource_id'?: string | null;
    /**
     *
     * @type {AuditLogAction}
     * @memberof AuditLog
     */
    'action'?: AuditLogAction;
    /**
     *
     * @type {AuditLogSource}
     * @memberof AuditLog
     */
    'source'?: AuditLogSource | null;
}


/**
 * Action recorded by an audit log entry
 * @export
 * @enum {string}
 */

export const AuditLogAction = {
    Delete: 'delete',
    Add: 'add',
    Edit: 'edit',
    Create: 'create',
    Remove: 'remove',
    Read: 'read'
} as const;

export type AuditLogAction = typeof AuditLogAction[keyof typeof AuditLogAction];


/**
 * Type of resource an audit log entry refers to
 * @export
 * @enum {string}
 */

export const AuditLogResourceType = {
    Group: 'group',
    GroupV2: 'group_v2',
    Role: 'role',
    RoleV2: 'role_v2',
    User: 'user',
    Permission: 'permission',
    Workspace: 'workspace',
    RoleBinding: 'role_binding'
} as const;

export type AuditLogResourceType = typeof AuditLogResourceType[keyof typeof AuditLogResourceType];


/**
 * Origin of the request that produced the audit log entry. null for ordinary API requests.
 * @export
 * @enum {string}
 */

export const AuditLogSource = {
    AiAssistant: 'ai_assistant'
} as const;

export type AuditLogSource = typeof AuditLogSource[keyof typeof AuditLogSource];


/**
 *
 * @export
 * @interface AuditLogsList200Response
 */
export interface AuditLogsList200Response {
    /**
     *
     * @type {CursorPaginationMeta}
     * @memberof AuditLogsList200Response
     */
    'meta': CursorPaginationMeta;
    /**
     *
     * @type {CursorPaginationLinks}
     * @memberof AuditLogsList200Response
     */
    'links': CursorPaginationLinks;
    /**
     *
     * @type {Array<AuditLog>}
     * @memberof AuditLogsList200Response
     */
    'data': Array<AuditLog>;
}
/**
 *
 * @export
 * @interface CursorPaginationLinks
 */
export interface CursorPaginationLinks {
    /**
     * The next link in pagination
     * @type {string}
     * @memberof CursorPaginationLinks
     */
    'next': string | null;
    /**
     * The previous link in pagination
     * @type {string}
     * @memberof CursorPaginationLinks
     */
    'previous': string | null;
}
/**
 *
 * @export
 * @interface CursorPaginationMeta
 */
export interface CursorPaginationMeta {
    /**
     * Limit for pagination. Controls the maximum number of items returned. Default: 10. Use -1 to return all objects in a single response.  Maximum values (enforced server-side, not in schema): - Workspaces: 3000 - All other list endpoints: 1000
     * @type {number}
     * @memberof CursorPaginationMeta
     */
    'limit': number;
}
/**
 * Exclude bindings by source type: \'none\' (default) shows all, \'indirect\' excludes inherited, \'direct\' excludes direct
 * @export
 * @enum {string}
 */

export const ExcludeSources = {
    Direct: 'direct',
    Indirect: 'indirect',
    None: 'none'
} as const;

export type ExcludeSources = typeof ExcludeSources[keyof typeof ExcludeSources];


/**
 * Group scope filter for controlling group visibility
 * @export
 * @enum {string}
 */

export const GroupScope = {
    OrgId: 'org_id',
    Principal: 'principal'
} as const;

export type GroupScope = typeof GroupScope[keyof typeof GroupScope];


/**
 * Principals to add to a group. At least one of usernames or service_accounts must be present and non-empty; an empty object is rejected.
 * @export
 * @interface GroupsAddPrincipalsInput
 */
export interface GroupsAddPrincipalsInput {
    /**
     * Usernames to add. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddPrincipalsInput
     */
    'usernames': Array<string>;
    /**
     * Service account client IDs to add. Must contain at least one item. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddPrincipalsInput
     */
    'service_accounts': Array<string>;
}
/**
 * Add principals by service account client ID. usernames may also be supplied.
 * @export
 * @interface GroupsAddServiceAccountsInput
 */
export interface GroupsAddServiceAccountsInput {
    /**
     * Usernames to add. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddServiceAccountsInput
     */
    'usernames'?: Array<string>;
    /**
     * Service account client IDs to add. Must contain at least one item. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddServiceAccountsInput
     */
    'service_accounts': Array<string>;
}
/**
 * Add principals by username. service_accounts may also be supplied.
 * @export
 * @interface GroupsAddUsernamesInput
 */
export interface GroupsAddUsernamesInput {
    /**
     * Usernames to add. Must contain at least one item. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddUsernamesInput
     */
    'usernames': Array<string>;
    /**
     * Service account client IDs to add. At most 100 unique identifiers are allowed after deduplication.
     * @type {Array<string>}
     * @memberof GroupsAddUsernamesInput
     */
    'service_accounts'?: Array<string>;
}
/**
 *
 * @export
 * @interface GroupsCreate400Response
 */
export interface GroupsCreate400Response {
    /**
     *
     * @type {ProblemsProblemType}
     * @memberof GroupsCreate400Response
     */
    'type': ProblemsProblemType;
    /**
     *
     * @type {number}
     * @memberof GroupsCreate400Response
     */
    'status'?: GroupsCreate400ResponseStatusEnum;
    /**
     *
     * @type {string}
     * @memberof GroupsCreate400Response
     */
    'title': string;
    /**
     *
     * @type {string}
     * @memberof GroupsCreate400Response
     */
    'detail': string;
    /**
     *
     * @type {string}
     * @memberof GroupsCreate400Response
     */
    'instance'?: string;
}

export const GroupsCreate400ResponseStatusEnum = {
    NUMBER_400: 400
} as const;

export type GroupsCreate400ResponseStatusEnum = typeof GroupsCreate400ResponseStatusEnum[keyof typeof GroupsCreate400ResponseStatusEnum];

/**
 *
 * @export
 * @interface GroupsDestroy400Response
 */
export interface GroupsDestroy400Response {
    /**
     *
     * @type {ProblemsProblemType}
     * @memberof GroupsDestroy400Response
     */
    'type': ProblemsProblemType;
    /**
     *
     * @type {number}
     * @memberof GroupsDestroy400Response
     */
    'status'?: GroupsDestroy400ResponseStatusEnum;
    /**
     *
     * @type {string}
     * @memberof GroupsDestroy400Response
     */
    'title': string;
    /**
     *
     * @type {string}
     * @memberof GroupsDestroy400Response
     */
    'detail': string;
    /**
     *
     * @type {string}
     * @memberof GroupsDestroy400Response
     */
    'instance'?: string;
}

export const GroupsDestroy400ResponseStatusEnum = {
    NUMBER_400: 400
} as const;

export type GroupsDestroy400ResponseStatusEnum = typeof GroupsDestroy400ResponseStatusEnum[keyof typeof GroupsDestroy400ResponseStatusEnum];

/**
 *
 * @export
 * @interface GroupsGroup
 */
export interface GroupsGroup {
    /**
     *
     * @type {string}
     * @memberof GroupsGroup
     */
    'uuid': string;
    /**
     * Name of the group
     * @type {string}
     * @memberof GroupsGroup
     */
    'name': string;
    /**
     * Description of the group
     * @type {string}
     * @memberof GroupsGroup
     */
    'description'?: string;
    /**
     * Number of user principals in the group (does not count service accounts, matching V1 principalCount semantics)
     * @type {number}
     * @memberof GroupsGroup
     */
    'principal_count': number;
    /**
     * Number of roles assigned to this group via role bindings
     * @type {number}
     * @memberof GroupsGroup
     */
    'role_count': number;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof GroupsGroup
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof GroupsGroup
     */
    'modified': string;
    /**
     * Whether this is a system-managed group
     * @type {boolean}
     * @memberof GroupsGroup
     */
    'system': boolean;
    /**
     * Whether this is the platform default group
     * @type {boolean}
     * @memberof GroupsGroup
     */
    'platform_default': boolean;
    /**
     * Whether this is the admin default group
     * @type {boolean}
     * @memberof GroupsGroup
     */
    'admin_default': boolean;
}
/**
 *
 * @export
 * @interface GroupsGroupInput
 */
export interface GroupsGroupInput {
    /**
     * Name of the group
     * @type {string}
     * @memberof GroupsGroupInput
     */
    'name': string;
    /**
     * Description of the group
     * @type {string}
     * @memberof GroupsGroupInput
     */
    'description'?: string;
}
/**
 *
 * @export
 * @interface GroupsGroupListResponse
 */
export interface GroupsGroupListResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof GroupsGroupListResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof GroupsGroupListResponse
     */
    'links': OffsetPaginationLinks;
    /**
     *
     * @type {Array<GroupsGroup>}
     * @memberof GroupsGroupListResponse
     */
    'data': Array<GroupsGroup>;
}
/**
 *
 * @export
 * @interface GroupsPrincipalListResponse
 */
export interface GroupsPrincipalListResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof GroupsPrincipalListResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof GroupsPrincipalListResponse
     */
    'links': OffsetPaginationLinks;
    /**
     *
     * @type {Array<Principal>}
     * @memberof GroupsPrincipalListResponse
     */
    'data': Array<Principal>;
}
/**
 *
 * @export
 * @interface GroupsUpdate400Response
 */
export interface GroupsUpdate400Response {
    /**
     *
     * @type {ProblemsProblemType}
     * @memberof GroupsUpdate400Response
     */
    'type': ProblemsProblemType;
    /**
     *
     * @type {number}
     * @memberof GroupsUpdate400Response
     */
    'status'?: GroupsUpdate400ResponseStatusEnum;
    /**
     *
     * @type {string}
     * @memberof GroupsUpdate400Response
     */
    'title': string;
    /**
     *
     * @type {string}
     * @memberof GroupsUpdate400Response
     */
    'detail': string;
    /**
     *
     * @type {string}
     * @memberof GroupsUpdate400Response
     */
    'instance'?: string;
}

export const GroupsUpdate400ResponseStatusEnum = {
    NUMBER_400: 400
} as const;

export type GroupsUpdate400ResponseStatusEnum = typeof GroupsUpdate400ResponseStatusEnum[keyof typeof GroupsUpdate400ResponseStatusEnum];

/**
 *
 * @export
 * @interface OffsetPagination
 */
export interface OffsetPagination {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof OffsetPagination
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof OffsetPagination
     */
    'links': OffsetPaginationLinks;
}
/**
 *
 * @export
 * @interface OffsetPaginationLinks
 */
export interface OffsetPaginationLinks {
    /**
     * The first link in pagination
     * @type {string}
     * @memberof OffsetPaginationLinks
     */
    'first': string | null;
    /**
     * The next link in pagination
     * @type {string}
     * @memberof OffsetPaginationLinks
     */
    'next': string | null;
    /**
     * The previous link in pagination
     * @type {string}
     * @memberof OffsetPaginationLinks
     */
    'previous': string | null;
    /**
     * The last link in pagination
     * @type {string}
     * @memberof OffsetPaginationLinks
     */
    'last': string | null;
}
/**
 *
 * @export
 * @interface OffsetPaginationMeta
 */
export interface OffsetPaginationMeta {
    /**
     * Total count of objects
     * @type {number}
     * @memberof OffsetPaginationMeta
     */
    'count': number;
    /**
     * Limit for pagination. Controls the maximum number of items returned. Default: 10. Use -1 to return all objects in a single response.  Maximum values (enforced server-side, not in schema): - Workspaces: 3000 - All other list endpoints: 1000
     * @type {number}
     * @memberof OffsetPaginationMeta
     */
    'limit': number;
    /**
     * Offset for offset-based pagination. The number of items to skip before starting to return results.
     * @type {number}
     * @memberof OffsetPaginationMeta
     */
    'offset': number;
}
/**
 *
 * @export
 * @interface Permission
 */
export interface Permission {
    /**
     *
     * @type {string}
     * @memberof Permission
     */
    'application'?: string;
    /**
     *
     * @type {string}
     * @memberof Permission
     */
    'resource_type'?: string;
    /**
     * The action allowed by this permission (e.g. \'read\', \'create\', \'delete\', \'update\'). Equivalent to `verb` in the v1 API.
     * @type {string}
     * @memberof Permission
     */
    'operation'?: string;
    /**
     * The full permission string, e.g. \'rbac:workspace:read\'.
     * @type {string}
     * @memberof Permission
     */
    'permission'?: string;
    /**
     * A description of what this permission grants access to.
     * @type {string}
     * @memberof Permission
     */
    'description'?: string;
    /**
     * List of other permission strings that are required alongside this one.
     * @type {Array<string>}
     * @memberof Permission
     */
    'requires'?: Array<string>;
}
/**
 * Permission data for role create and update operations. Unlike `Permission`, all fields are required.
 * @export
 * @interface PermissionWrite
 */
export interface PermissionWrite {
    /**
     *
     * @type {string}
     * @memberof PermissionWrite
     */
    'application': string;
    /**
     *
     * @type {string}
     * @memberof PermissionWrite
     */
    'resource_type': string;
    /**
     * The action allowed by this permission (e.g. \'read\', \'create\', \'delete\', \'update\'). Equivalent to `verb` in the v1 API.
     * @type {string}
     * @memberof PermissionWrite
     */
    'operation': string;
}
/**
 *
 * @export
 * @interface PermissionsPermissionListResponse
 */
export interface PermissionsPermissionListResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof PermissionsPermissionListResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof PermissionsPermissionListResponse
     */
    'links': OffsetPaginationLinks;
    /**
     * List of permissions
     * @type {Array<Permission>}
     * @memberof PermissionsPermissionListResponse
     */
    'data': Array<Permission>;
}
/**
 *
 * @export
 * @interface PermissionsPermissionOptionsResponse
 */
export interface PermissionsPermissionOptionsResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof PermissionsPermissionOptionsResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof PermissionsPermissionOptionsResponse
     */
    'links': OffsetPaginationLinks;
    /**
     * List of distinct values for the requested field
     * @type {Array<string>}
     * @memberof PermissionsPermissionOptionsResponse
     */
    'data': Array<string>;
}
/**
 *
 * @export
 * @interface Principal
 */
export interface Principal {
    /**
     *
     * @type {string}
     * @memberof Principal
     */
    'uuid': string;
    /**
     * Username of the principal
     * @type {string}
     * @memberof Principal
     */
    'username': string;
    /**
     *
     * @type {PrincipalType}
     * @memberof Principal
     */
    'type': PrincipalType;
    /**
     * External user ID. null for service accounts.
     * @type {string}
     * @memberof Principal
     */
    'user_id': string | null;
    /**
     * Service account client ID. null for users.
     * @type {string}
     * @memberof Principal
     */
    'service_account_id': string | null;
    /**
     * Sub-kind of a service account, as reported by the identity service: \"service_access_token\" for a service access token. null for users, for ordinary service accounts, and for service accounts whose sub-kind has not been learned from the identity service yet -- treat null as an ordinary service account. `type` stays \"service-account\" for both kinds, so this is the only discriminator.
     * @type {string}
     * @memberof Principal
     */
    'service_account_type': string | null;
    /**
     * Number of groups the principal belongs to
     * @type {number}
     * @memberof Principal
     */
    'group_count': number;
    /**
     * Display name of the service account. Only present for service-account principals.
     * @type {string}
     * @memberof Principal
     */
    'display_name'?: string;
    /**
     * Description of the service account. Only present for service-account principals.
     * @type {string}
     * @memberof Principal
     */
    'description'?: string | null;
    /**
     * Owner username of the service account. Only present for service-account principals.
     * @type {string}
     * @memberof Principal
     */
    'owner'?: string;
    /**
     * Unix timestamp when the service account was created. Only present for service-account principals.
     * @type {number}
     * @memberof Principal
     */
    'time_created'?: number;
}


/**
 *
 * @export
 * @interface PrincipalListResponse
 */
export interface PrincipalListResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof PrincipalListResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof PrincipalListResponse
     */
    'links': OffsetPaginationLinks;
    /**
     *
     * @type {Array<Principal>}
     * @memberof PrincipalListResponse
     */
    'data': Array<Principal>;
}
/**
 * Principal type
 * @export
 * @enum {string}
 */

export const PrincipalType = {
    User: 'user',
    ServiceAccount: 'service-account'
} as const;

export type PrincipalType = typeof PrincipalType[keyof typeof PrincipalType];


/**
 * Principal type filter for listing principals. Extends PrincipalType with \'all\' to return both users and service accounts.
 * @export
 * @enum {string}
 */

export const PrincipalTypeFilter = {
    User: 'user',
    ServiceAccount: 'service-account',
    All: 'all'
} as const;

export type PrincipalTypeFilter = typeof PrincipalTypeFilter[keyof typeof PrincipalTypeFilter];


/**
 *
 * @export
 * @interface ProblemsProblem400
 */
export interface ProblemsProblem400 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400
     */
    'type': ProblemsProblem400TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400
     */
    'title': ProblemsProblem400TitleEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400
     */
    'detail': string;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem400
     */
    'status'?: ProblemsProblem400StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400
     */
    'instance'?: string;
}

export const ProblemsProblem400TypeEnum = {
    HttpProjectKesselOrgProblemsInvalidRequest: 'http://project-kessel.org/problems/invalid-request'
} as const;

export type ProblemsProblem400TypeEnum = typeof ProblemsProblem400TypeEnum[keyof typeof ProblemsProblem400TypeEnum];
export const ProblemsProblem400TitleEnum = {
    TheRequestPayloadContainsInvalidSyntax: 'The request payload contains invalid syntax.'
} as const;

export type ProblemsProblem400TitleEnum = typeof ProblemsProblem400TitleEnum[keyof typeof ProblemsProblem400TitleEnum];
export const ProblemsProblem400StatusEnum = {
    NUMBER_400: 400
} as const;

export type ProblemsProblem400StatusEnum = typeof ProblemsProblem400StatusEnum[keyof typeof ProblemsProblem400StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem400AlreadyExists
 */
export interface ProblemsProblem400AlreadyExists {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400AlreadyExists
     */
    'type': ProblemsProblem400AlreadyExistsTypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400AlreadyExists
     */
    'title': ProblemsProblem400AlreadyExistsTitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem400AlreadyExists
     */
    'status'?: ProblemsProblem400AlreadyExistsStatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400AlreadyExists
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400AlreadyExists
     */
    'instance'?: string;
}

export const ProblemsProblem400AlreadyExistsTypeEnum = {
    HttpProjectKesselOrgProblemsAlreadyExists: 'http://project-kessel.org/problems/already-exists'
} as const;

export type ProblemsProblem400AlreadyExistsTypeEnum = typeof ProblemsProblem400AlreadyExistsTypeEnum[keyof typeof ProblemsProblem400AlreadyExistsTypeEnum];
export const ProblemsProblem400AlreadyExistsTitleEnum = {
    TheResourceAlreadyExists: 'The resource already exists.'
} as const;

export type ProblemsProblem400AlreadyExistsTitleEnum = typeof ProblemsProblem400AlreadyExistsTitleEnum[keyof typeof ProblemsProblem400AlreadyExistsTitleEnum];
export const ProblemsProblem400AlreadyExistsStatusEnum = {
    NUMBER_400: 400
} as const;

export type ProblemsProblem400AlreadyExistsStatusEnum = typeof ProblemsProblem400AlreadyExistsStatusEnum[keyof typeof ProblemsProblem400AlreadyExistsStatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem400ProtectedObject
 */
export interface ProblemsProblem400ProtectedObject {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400ProtectedObject
     */
    'type': ProblemsProblem400ProtectedObjectTypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400ProtectedObject
     */
    'title': ProblemsProblem400ProtectedObjectTitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem400ProtectedObject
     */
    'status'?: ProblemsProblem400ProtectedObjectStatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400ProtectedObject
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem400ProtectedObject
     */
    'instance'?: string;
}

export const ProblemsProblem400ProtectedObjectTypeEnum = {
    HttpProjectKesselOrgProblemsProtectedInternalObject: 'http://project-kessel.org/problems/protected-internal-object'
} as const;

export type ProblemsProblem400ProtectedObjectTypeEnum = typeof ProblemsProblem400ProtectedObjectTypeEnum[keyof typeof ProblemsProblem400ProtectedObjectTypeEnum];
export const ProblemsProblem400ProtectedObjectTitleEnum = {
    AnInternalObjectCannotBeModified: 'An internal object cannot be modified.'
} as const;

export type ProblemsProblem400ProtectedObjectTitleEnum = typeof ProblemsProblem400ProtectedObjectTitleEnum[keyof typeof ProblemsProblem400ProtectedObjectTitleEnum];
export const ProblemsProblem400ProtectedObjectStatusEnum = {
    NUMBER_400: 400
} as const;

export type ProblemsProblem400ProtectedObjectStatusEnum = typeof ProblemsProblem400ProtectedObjectStatusEnum[keyof typeof ProblemsProblem400ProtectedObjectStatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem401
 */
export interface ProblemsProblem401 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem401
     */
    'type': ProblemsProblem401TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem401
     */
    'title': ProblemsProblem401TitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem401
     */
    'status'?: ProblemsProblem401StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem401
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem401
     */
    'instance'?: string;
}

export const ProblemsProblem401TypeEnum = {
    HttpProjectKesselOrgProblemsUnauthenticated: 'http://project-kessel.org/problems/unauthenticated'
} as const;

export type ProblemsProblem401TypeEnum = typeof ProblemsProblem401TypeEnum[keyof typeof ProblemsProblem401TypeEnum];
export const ProblemsProblem401TitleEnum = {
    AuthenticationCredentialsWereNotProvidedOrAreInvalid: 'Authentication credentials were not provided or are invalid.'
} as const;

export type ProblemsProblem401TitleEnum = typeof ProblemsProblem401TitleEnum[keyof typeof ProblemsProblem401TitleEnum];
export const ProblemsProblem401StatusEnum = {
    NUMBER_401: 401
} as const;

export type ProblemsProblem401StatusEnum = typeof ProblemsProblem401StatusEnum[keyof typeof ProblemsProblem401StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem403
 */
export interface ProblemsProblem403 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem403
     */
    'type': ProblemsProblem403TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem403
     */
    'title': ProblemsProblem403TitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem403
     */
    'status'?: ProblemsProblem403StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem403
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem403
     */
    'instance'?: string;
}

export const ProblemsProblem403TypeEnum = {
    HttpProjectKesselOrgProblemsInsufficientPermission: 'http://project-kessel.org/problems/insufficient-permission'
} as const;

export type ProblemsProblem403TypeEnum = typeof ProblemsProblem403TypeEnum[keyof typeof ProblemsProblem403TypeEnum];
export const ProblemsProblem403TitleEnum = {
    YouDoNotHavePermissionToPerformThisAction: 'You do not have permission to perform this action.'
} as const;

export type ProblemsProblem403TitleEnum = typeof ProblemsProblem403TitleEnum[keyof typeof ProblemsProblem403TitleEnum];
export const ProblemsProblem403StatusEnum = {
    NUMBER_403: 403
} as const;

export type ProblemsProblem403StatusEnum = typeof ProblemsProblem403StatusEnum[keyof typeof ProblemsProblem403StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem404
 */
export interface ProblemsProblem404 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem404
     */
    'type': ProblemsProblem404TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem404
     */
    'title': ProblemsProblem404TitleEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem404
     */
    'detail': string;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem404
     */
    'status'?: ProblemsProblem404StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem404
     */
    'instance'?: string;
}

export const ProblemsProblem404TypeEnum = {
    HttpProjectKesselOrgProblemsNotFound: 'http://project-kessel.org/problems/not-found'
} as const;

export type ProblemsProblem404TypeEnum = typeof ProblemsProblem404TypeEnum[keyof typeof ProblemsProblem404TypeEnum];
export const ProblemsProblem404TitleEnum = {
    NotFound: 'Not found.'
} as const;

export type ProblemsProblem404TitleEnum = typeof ProblemsProblem404TitleEnum[keyof typeof ProblemsProblem404TitleEnum];
export const ProblemsProblem404StatusEnum = {
    NUMBER_404: 404
} as const;

export type ProblemsProblem404StatusEnum = typeof ProblemsProblem404StatusEnum[keyof typeof ProblemsProblem404StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem409
 */
export interface ProblemsProblem409 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem409
     */
    'type': ProblemsProblem409TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem409
     */
    'title': ProblemsProblem409TitleEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem409
     */
    'detail': string;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem409
     */
    'status'?: ProblemsProblem409StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem409
     */
    'instance'?: string;
}

export const ProblemsProblem409TypeEnum = {
    HttpProjectKesselOrgProblemsConflict: 'http://project-kessel.org/problems/conflict'
} as const;

export type ProblemsProblem409TypeEnum = typeof ProblemsProblem409TypeEnum[keyof typeof ProblemsProblem409TypeEnum];
export const ProblemsProblem409TitleEnum = {
    Conflict: 'Conflict.'
} as const;

export type ProblemsProblem409TitleEnum = typeof ProblemsProblem409TitleEnum[keyof typeof ProblemsProblem409TitleEnum];
export const ProblemsProblem409StatusEnum = {
    NUMBER_409: 409
} as const;

export type ProblemsProblem409StatusEnum = typeof ProblemsProblem409StatusEnum[keyof typeof ProblemsProblem409StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem500
 */
export interface ProblemsProblem500 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem500
     */
    'type': ProblemsProblem500TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem500
     */
    'title': ProblemsProblem500TitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem500
     */
    'status'?: ProblemsProblem500StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem500
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem500
     */
    'instance'?: string;
}

export const ProblemsProblem500TypeEnum = {
    HttpProjectKesselOrgProblemsInternalError: 'http://project-kessel.org/problems/internal-error'
} as const;

export type ProblemsProblem500TypeEnum = typeof ProblemsProblem500TypeEnum[keyof typeof ProblemsProblem500TypeEnum];
export const ProblemsProblem500TitleEnum = {
    UnexpectedErrorOccurred: 'Unexpected error occurred.'
} as const;

export type ProblemsProblem500TitleEnum = typeof ProblemsProblem500TitleEnum[keyof typeof ProblemsProblem500TitleEnum];
export const ProblemsProblem500StatusEnum = {
    NUMBER_500: 500
} as const;

export type ProblemsProblem500StatusEnum = typeof ProblemsProblem500StatusEnum[keyof typeof ProblemsProblem500StatusEnum];

/**
 *
 * @export
 * @interface ProblemsProblem503
 */
export interface ProblemsProblem503 {
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem503
     */
    'type': ProblemsProblem503TypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem503
     */
    'title': ProblemsProblem503TitleEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem503
     */
    'detail': string;
    /**
     *
     * @type {number}
     * @memberof ProblemsProblem503
     */
    'status'?: ProblemsProblem503StatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsProblem503
     */
    'instance'?: string;
}

export const ProblemsProblem503TypeEnum = {
    HttpProjectKesselOrgProblemsServiceUnavailable: 'http://project-kessel.org/problems/service-unavailable'
} as const;

export type ProblemsProblem503TypeEnum = typeof ProblemsProblem503TypeEnum[keyof typeof ProblemsProblem503TypeEnum];
export const ProblemsProblem503TitleEnum = {
    ADownstreamDependencyIsTemporarilyUnavailablePleaseRetryShortly: 'A downstream dependency is temporarily unavailable. Please retry shortly.'
} as const;

export type ProblemsProblem503TitleEnum = typeof ProblemsProblem503TitleEnum[keyof typeof ProblemsProblem503TitleEnum];
export const ProblemsProblem503StatusEnum = {
    NUMBER_503: 503
} as const;

export type ProblemsProblem503StatusEnum = typeof ProblemsProblem503StatusEnum[keyof typeof ProblemsProblem503StatusEnum];

/**
 *
 * @export
 * @enum {string}
 */

export const ProblemsProblemType = {
    InsufficientPermission: 'http://project-kessel.org/problems/insufficient-permission',
    Unauthenticated: 'http://project-kessel.org/problems/unauthenticated',
    NotFound: 'http://project-kessel.org/problems/not-found',
    InternalError: 'http://project-kessel.org/problems/internal-error',
    InvalidRequest: 'http://project-kessel.org/problems/invalid-request',
    AlreadyExists: 'http://project-kessel.org/problems/already-exists',
    WorkspaceNotEmpty: 'http://project-kessel.org/problems/workspace-not-empty',
    ServiceUnavailable: 'http://project-kessel.org/problems/service-unavailable',
    Conflict: 'http://project-kessel.org/problems/conflict',
    ProtectedInternalObject: 'http://project-kessel.org/problems/protected-internal-object'
} as const;

export type ProblemsProblemType = typeof ProblemsProblemType[keyof typeof ProblemsProblemType];


/**
 *
 * @export
 * @interface ProblemsWorkspaceProblem400WorkspaceNotEmpty
 */
export interface ProblemsWorkspaceProblem400WorkspaceNotEmpty {
    /**
     *
     * @type {string}
     * @memberof ProblemsWorkspaceProblem400WorkspaceNotEmpty
     */
    'type': ProblemsWorkspaceProblem400WorkspaceNotEmptyTypeEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsWorkspaceProblem400WorkspaceNotEmpty
     */
    'title': ProblemsWorkspaceProblem400WorkspaceNotEmptyTitleEnum;
    /**
     *
     * @type {number}
     * @memberof ProblemsWorkspaceProblem400WorkspaceNotEmpty
     */
    'status'?: ProblemsWorkspaceProblem400WorkspaceNotEmptyStatusEnum;
    /**
     *
     * @type {string}
     * @memberof ProblemsWorkspaceProblem400WorkspaceNotEmpty
     */
    'detail'?: string;
    /**
     *
     * @type {string}
     * @memberof ProblemsWorkspaceProblem400WorkspaceNotEmpty
     */
    'instance'?: string;
}

export const ProblemsWorkspaceProblem400WorkspaceNotEmptyTypeEnum = {
    HttpProjectKesselOrgProblemsWorkspaceNotEmpty: 'http://project-kessel.org/problems/workspace-not-empty'
} as const;

export type ProblemsWorkspaceProblem400WorkspaceNotEmptyTypeEnum = typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyTypeEnum[keyof typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyTypeEnum];
export const ProblemsWorkspaceProblem400WorkspaceNotEmptyTitleEnum = {
    UnableToDeleteDueToWorkspaceDependencies: 'Unable to delete due to workspace dependencies'
} as const;

export type ProblemsWorkspaceProblem400WorkspaceNotEmptyTitleEnum = typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyTitleEnum[keyof typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyTitleEnum];
export const ProblemsWorkspaceProblem400WorkspaceNotEmptyStatusEnum = {
    NUMBER_400: 400
} as const;

export type ProblemsWorkspaceProblem400WorkspaceNotEmptyStatusEnum = typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyStatusEnum[keyof typeof ProblemsWorkspaceProblem400WorkspaceNotEmptyStatusEnum];

/**
 * Resource type for role binding operations. \'workspace\' for workspace-scoped bindings (resource_id is workspace UUID). \'tenant\' for tenant-scoped bindings (resource_id is tenant resource ID in format {domain}/{org_id}, e.g. redhat/12345).
 * @export
 * @enum {string}
 */

export const ResourceType = {
    Workspace: 'workspace',
    Tenant: 'tenant'
} as const;

export type ResourceType = typeof ResourceType[keyof typeof ResourceType];


/**
 *
 * @export
 * @interface Role
 */
export interface Role {
    /**
     *
     * @type {string}
     * @memberof Role
     */
    'id'?: string;
    /**
     * A human readable name for the role. Must be unique within a tenant.
     * @type {string}
     * @memberof Role
     */
    'name'?: string;
    /**
     * A description of the role to help clarify its purpose. Does not need to be unique.
     * @type {string}
     * @memberof Role
     */
    'description'?: string;
    /**
     * List of permissions assigned to this role
     * @type {Array<Permission>}
     * @memberof Role
     */
    'permissions'?: Array<Permission>;
    /**
     * Number of permissions assigned to this role
     * @type {number}
     * @memberof Role
     */
    'permissions_count'?: number;
    /**
     * Timestamp of when the role was created
     * @type {string}
     * @memberof Role
     */
    'created'?: string;
    /**
     * Timestamp of when the role was last modified
     * @type {string}
     * @memberof Role
     */
    'modified'?: string;
    /**
     * Timestamp of when the role was last modified (deprecated, use modified)
     * @type {string}
     * @memberof Role
     */
    'last_modified'?: string;
    /**
     * ID of the organization that owns this role. Will not be populated if roles belong to the Public Tenant.
     * @type {string}
     * @memberof Role
     */
    'org_id'?: string;
}
/**
 *
 * @export
 * @interface RoleBindingsBaseSubject
 */
export interface RoleBindingsBaseSubject {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsBaseSubject
     */
    'id'?: string;
    /**
     * Type of subject
     * @type {string}
     * @memberof RoleBindingsBaseSubject
     */
    'type': string;
}
/**
 * Batch request to create multiple role bindings
 * @export
 * @interface RoleBindingsBatchCreateRoleBindingsRequest
 */
export interface RoleBindingsBatchCreateRoleBindingsRequest {
    /**
     * List of role bindings to create (maximum 100)
     * @type {Array<RoleBindingsCreateRoleBindingsRequest>}
     * @memberof RoleBindingsBatchCreateRoleBindingsRequest
     */
    'requests': Array<RoleBindingsCreateRoleBindingsRequest>;
}
/**
 * Response containing the created role bindings
 * @export
 * @interface RoleBindingsBatchCreateRoleBindingsResponse
 */
export interface RoleBindingsBatchCreateRoleBindingsResponse {
    /**
     * The role bindings that were created
     * @type {Array<RoleBindingsRoleBinding>}
     * @memberof RoleBindingsBatchCreateRoleBindingsResponse
     */
    'role_bindings': Array<RoleBindingsRoleBinding>;
}
/**
 * Subject kind for create/batch, by-subject, and list filters on the binding\'s subject (group UUID or user/principal UUID). Does not include principal as a separate type string; for external user ID use GET /role-bindings/ with granted_subject_type=principal and granted_subject.principal.user_id.
 * @export
 * @enum {string}
 */

export const RoleBindingsBindingSubjectType = {
    User: 'user',
    Group: 'group'
} as const;

export type RoleBindingsBindingSubjectType = typeof RoleBindingsBindingSubjectType[keyof typeof RoleBindingsBindingSubjectType];


/**
 * Request body for creating role bindings
 * @export
 * @interface RoleBindingsCreateRoleBindingsRequest
 */
export interface RoleBindingsCreateRoleBindingsRequest {
    /**
     *
     * @type {RoleBindingsCreateRoleBindingsRequestResource}
     * @memberof RoleBindingsCreateRoleBindingsRequest
     */
    'resource': RoleBindingsCreateRoleBindingsRequestResource;
    /**
     *
     * @type {RoleBindingsCreateRoleBindingsRequestSubject}
     * @memberof RoleBindingsCreateRoleBindingsRequest
     */
    'subject': RoleBindingsCreateRoleBindingsRequestSubject;
    /**
     *
     * @type {RoleBindingsCreateRoleBindingsRequestRole}
     * @memberof RoleBindingsCreateRoleBindingsRequest
     */
    'role': RoleBindingsCreateRoleBindingsRequestRole;
}
/**
 * Resource to bind the role to
 * @export
 * @interface RoleBindingsCreateRoleBindingsRequestResource
 */
export interface RoleBindingsCreateRoleBindingsRequestResource {
    /**
     * Identifier of the resource
     * @type {string}
     * @memberof RoleBindingsCreateRoleBindingsRequestResource
     */
    'id': string;
    /**
     * Type of resource
     * @type {string}
     * @memberof RoleBindingsCreateRoleBindingsRequestResource
     */
    'type': string;
}
/**
 * Role to assign
 * @export
 * @interface RoleBindingsCreateRoleBindingsRequestRole
 */
export interface RoleBindingsCreateRoleBindingsRequestRole {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsCreateRoleBindingsRequestRole
     */
    'id': string;
}
/**
 * Subject to grant access to
 * @export
 * @interface RoleBindingsCreateRoleBindingsRequestSubject
 */
export interface RoleBindingsCreateRoleBindingsRequestSubject {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsCreateRoleBindingsRequestSubject
     */
    'id': string;
    /**
     *
     * @type {RoleBindingsBindingSubjectType}
     * @memberof RoleBindingsCreateRoleBindingsRequestSubject
     */
    'type': RoleBindingsBindingSubjectType;
}


/**
 * Effective-grant filter for GET /role-bindings/ only. With type principal, use query granted_subject.principal.user_id. Cannot be combined with subject_type/subject_id on the same request. Not used on /role-bindings/by-subject/.
 * @export
 * @enum {string}
 */

export const RoleBindingsGrantedSubjectFilterType = {
    User: 'user',
    Group: 'group',
    Principal: 'principal'
} as const;

export type RoleBindingsGrantedSubjectFilterType = typeof RoleBindingsGrantedSubjectFilterType[keyof typeof RoleBindingsGrantedSubjectFilterType];


/**
 *
 * @export
 * @interface RoleBindingsGroupDetails
 */
export interface RoleBindingsGroupDetails {
    /**
     * Name of the group
     * @type {string}
     * @memberof RoleBindingsGroupDetails
     */
    'name'?: string;
    /**
     * Description of the group
     * @type {string}
     * @memberof RoleBindingsGroupDetails
     */
    'description'?: string;
    /**
     * Number of users in the group
     * @type {number}
     * @memberof RoleBindingsGroupDetails
     */
    'user_count'?: number;
}
/**
 *
 * @export
 * @interface RoleBindingsGroupSubject
 */
export interface RoleBindingsGroupSubject extends RoleBindingsBaseSubject {
    /**
     * Type of subject
     * @type {string}
     * @memberof RoleBindingsGroupSubject
     */
    'type': RoleBindingsGroupSubjectTypeEnum;
    /**
     *
     * @type {RoleBindingsGroupDetails}
     * @memberof RoleBindingsGroupSubject
     */
    'group'?: RoleBindingsGroupDetails;
}

export const RoleBindingsGroupSubjectTypeEnum = {
    Group: 'group'
} as const;

export type RoleBindingsGroupSubjectTypeEnum = typeof RoleBindingsGroupSubjectTypeEnum[keyof typeof RoleBindingsGroupSubjectTypeEnum];

/**
 *
 * @export
 * @interface RoleBindingsList200Response
 */
export interface RoleBindingsList200Response {
    /**
     *
     * @type {CursorPaginationMeta}
     * @memberof RoleBindingsList200Response
     */
    'meta': CursorPaginationMeta;
    /**
     *
     * @type {CursorPaginationLinks}
     * @memberof RoleBindingsList200Response
     */
    'links': CursorPaginationLinks;
    /**
     *
     * @type {Array<RoleBindingsRoleBinding>}
     * @memberof RoleBindingsList200Response
     */
    'data': Array<RoleBindingsRoleBinding>;
}
/**
 *
 * @export
 * @interface RoleBindingsListBySubject200Response
 */
export interface RoleBindingsListBySubject200Response {
    /**
     *
     * @type {CursorPaginationMeta}
     * @memberof RoleBindingsListBySubject200Response
     */
    'meta': CursorPaginationMeta;
    /**
     *
     * @type {CursorPaginationLinks}
     * @memberof RoleBindingsListBySubject200Response
     */
    'links': CursorPaginationLinks;
    /**
     *
     * @type {Array<RoleBindingsRoleBindingBySubject>}
     * @memberof RoleBindingsListBySubject200Response
     */
    'data': Array<RoleBindingsRoleBindingBySubject>;
}
/**
 *
 * @export
 * @interface RoleBindingsResource
 */
export interface RoleBindingsResource {
    /**
     * Resource identifier
     * @type {string}
     * @memberof RoleBindingsResource
     */
    'id'?: string;
    /**
     * Resource name
     * @type {string}
     * @memberof RoleBindingsResource
     */
    'name'?: string;
    /**
     * Resource type
     * @type {string}
     * @memberof RoleBindingsResource
     */
    'type'?: string;
}
/**
 *
 * @export
 * @interface RoleBindingsRoleBinding
 */
export interface RoleBindingsRoleBinding {
    /**
     *
     * @type {Role}
     * @memberof RoleBindingsRoleBinding
     */
    'role'?: Role;
    /**
     *
     * @type {RoleBindingsRoleBindingSubject}
     * @memberof RoleBindingsRoleBinding
     */
    'subject'?: RoleBindingsRoleBindingSubject;
    /**
     *
     * @type {RoleBindingsResource}
     * @memberof RoleBindingsRoleBinding
     */
    'resource'?: RoleBindingsResource;
    /**
     * Resources from which this role binding is sourced (direct or inherited)
     * @type {Array<RoleBindingsResource>}
     * @memberof RoleBindingsRoleBinding
     */
    'sources'?: Array<RoleBindingsResource>;
}
/**
 *
 * @export
 * @interface RoleBindingsRoleBindingBySubject
 */
export interface RoleBindingsRoleBindingBySubject {
    /**
     * Timestamp of last modification
     * @type {string}
     * @memberof RoleBindingsRoleBindingBySubject
     */
    'last_modified'?: string;
    /**
     *
     * @type {RoleBindingsRoleBindingBySubjectSubject}
     * @memberof RoleBindingsRoleBindingBySubject
     */
    'subject'?: RoleBindingsRoleBindingBySubjectSubject;
    /**
     * Roles assigned to the subject
     * @type {Array<Role>}
     * @memberof RoleBindingsRoleBindingBySubject
     */
    'roles'?: Array<Role>;
    /**
     *
     * @type {RoleBindingsResource}
     * @memberof RoleBindingsRoleBindingBySubject
     */
    'resource'?: RoleBindingsResource;
    /**
     * Resources from which this role binding is sourced (direct or inherited)
     * @type {Array<RoleBindingsResource>}
     * @memberof RoleBindingsRoleBindingBySubject
     */
    'sources'?: Array<RoleBindingsResource>;
}
/**
 * Subject of the role binding
 * @export
 * @interface RoleBindingsRoleBindingBySubjectSubject
 */
export interface RoleBindingsRoleBindingBySubjectSubject {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsRoleBindingBySubjectSubject
     */
    'id'?: string;
    /**
     * Type of subject
     * @type {string}
     * @memberof RoleBindingsRoleBindingBySubjectSubject
     */
    'type': string;
}
/**
 * The subject (user or group) that is granted the role
 * @export
 * @interface RoleBindingsRoleBindingSubject
 */
export interface RoleBindingsRoleBindingSubject {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsRoleBindingSubject
     */
    'id'?: string;
    /**
     * Type of subject
     * @type {string}
     * @memberof RoleBindingsRoleBindingSubject
     */
    'type': string;
}
/**
 * Request body for updating role bindings - contains the new roles to assign
 * @export
 * @interface RoleBindingsUpdateRoleBindingsRequest
 */
export interface RoleBindingsUpdateRoleBindingsRequest {
    /**
     * Roles to assign (replaces existing roles for the target binding). Empty array removes all bindings.
     * @type {Array<RoleBindingsUpdateRoleBindingsRequestRolesInner>}
     * @memberof RoleBindingsUpdateRoleBindingsRequest
     */
    'roles': Array<RoleBindingsUpdateRoleBindingsRequestRolesInner>;
}
/**
 *
 * @export
 * @interface RoleBindingsUpdateRoleBindingsRequestRolesInner
 */
export interface RoleBindingsUpdateRoleBindingsRequestRolesInner {
    /**
     *
     * @type {string}
     * @memberof RoleBindingsUpdateRoleBindingsRequestRolesInner
     */
    'id': string;
}
/**
 *
 * @export
 * @interface RoleBindingsUserDetails
 */
export interface RoleBindingsUserDetails {
    /**
     * Name of the user
     * @type {string}
     * @memberof RoleBindingsUserDetails
     */
    'username'?: string;
}
/**
 *
 * @export
 * @interface RoleBindingsUserSubject
 */
export interface RoleBindingsUserSubject extends RoleBindingsBaseSubject {
    /**
     * Type of subject
     * @type {string}
     * @memberof RoleBindingsUserSubject
     */
    'type': RoleBindingsUserSubjectTypeEnum;
    /**
     *
     * @type {RoleBindingsUserDetails}
     * @memberof RoleBindingsUserSubject
     */
    'user'?: RoleBindingsUserDetails;
}

export const RoleBindingsUserSubjectTypeEnum = {
    User: 'user'
} as const;

export type RoleBindingsUserSubjectTypeEnum = typeof RoleBindingsUserSubjectTypeEnum[keyof typeof RoleBindingsUserSubjectTypeEnum];

/**
 * Role name matching discriminator for the role_names filter
 * @export
 * @enum {string}
 */

export const RoleDiscriminator = {
    Any: 'any',
    All: 'all'
} as const;

export type RoleDiscriminator = typeof RoleDiscriminator[keyof typeof RoleDiscriminator];


/**
 * Data for request to delete multiple roles by ID.
 * @export
 * @interface RolesBatchDeleteRolesRequest
 */
export interface RolesBatchDeleteRolesRequest {
    /**
     * The IDs of the roles to delete. A maximum of 100 roles can be deleted in one batch.
     * @type {Array<string>}
     * @memberof RolesBatchDeleteRolesRequest
     */
    'ids': Array<string>;
}
/**
 * Role data for create and update operations
 * @export
 * @interface RolesCreateOrUpdateRoleRequest
 */
export interface RolesCreateOrUpdateRoleRequest {
    /**
     * A human readable name for the role. Must be unique within a tenant. Asterisks (*) are not allowed.
     * @type {string}
     * @memberof RolesCreateOrUpdateRoleRequest
     */
    'name': string;
    /**
     * A description of the role to help clarify its purpose. Does not need to be unique.
     * @type {string}
     * @memberof RolesCreateOrUpdateRoleRequest
     */
    'description'?: string;
    /**
     * List of permissions to assign to this role
     * @type {Array<PermissionWrite>}
     * @memberof RolesCreateOrUpdateRoleRequest
     */
    'permissions': Array<PermissionWrite>;
}
/**
 *
 * @export
 * @interface RolesList200Response
 */
export interface RolesList200Response {
    /**
     *
     * @type {CursorPaginationMeta}
     * @memberof RolesList200Response
     */
    'meta': CursorPaginationMeta;
    /**
     *
     * @type {CursorPaginationLinks}
     * @memberof RolesList200Response
     */
    'links': CursorPaginationLinks;
    /**
     *
     * @type {Array<Role>}
     * @memberof RolesList200Response
     */
    'data': Array<Role>;
}
/**
 *
 * @export
 * @interface Timestamps
 */
export interface Timestamps {
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof Timestamps
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof Timestamps
     */
    'modified': string;
}
/**
 *
 * @export
 * @enum {string}
 */

export const Versions = {
    V2: 'v2'
} as const;

export type Versions = typeof Versions[keyof typeof Versions];


/**
 *
 * @export
 * @interface WorkspacesBasicWorkspace
 */
export interface WorkspacesBasicWorkspace {
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesBasicWorkspace
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesBasicWorkspace
     */
    'description'?: string;
}
/**
 *
 * @export
 * @interface WorkspacesCreateWorkspaceRequest
 */
export interface WorkspacesCreateWorkspaceRequest {
    /**
     *
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceRequest
     */
    'parent_id'?: string;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceRequest
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceRequest
     */
    'description'?: string;
}
/**
 *
 * @export
 * @interface WorkspacesCreateWorkspaceResponse
 */
export interface WorkspacesCreateWorkspaceResponse {
    /**
     *
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesCreateWorkspaceResponse
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesDelete400Response
 */
export interface WorkspacesDelete400Response {
    /**
     *
     * @type {ProblemsProblemType}
     * @memberof WorkspacesDelete400Response
     */
    'type': ProblemsProblemType;
    /**
     *
     * @type {number}
     * @memberof WorkspacesDelete400Response
     */
    'status'?: WorkspacesDelete400ResponseStatusEnum;
    /**
     *
     * @type {string}
     * @memberof WorkspacesDelete400Response
     */
    'title': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesDelete400Response
     */
    'detail': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesDelete400Response
     */
    'instance'?: string;
}

export const WorkspacesDelete400ResponseStatusEnum = {
    NUMBER_400: 400
} as const;

export type WorkspacesDelete400ResponseStatusEnum = typeof WorkspacesDelete400ResponseStatusEnum[keyof typeof WorkspacesDelete400ResponseStatusEnum];

/**
 *
 * @export
 * @interface WorkspacesMoveWorkspaceRequest
 */
export interface WorkspacesMoveWorkspaceRequest {
    /**
     *
     * @type {string}
     * @memberof WorkspacesMoveWorkspaceRequest
     */
    'parent_id': string;
}
/**
 *
 * @export
 * @interface WorkspacesMoveWorkspaceResponse
 */
export interface WorkspacesMoveWorkspaceResponse {
    /**
     *
     * @type {string}
     * @memberof WorkspacesMoveWorkspaceResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesMoveWorkspaceResponse
     */
    'parent_id': string;
}
/**
 *
 * @export
 * @interface WorkspacesPatchWorkspaceRequest
 */
export interface WorkspacesPatchWorkspaceRequest {
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceRequest
     */
    'name'?: string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceRequest
     */
    'description'?: string;
}
/**
 *
 * @export
 * @interface WorkspacesPatchWorkspaceResponse
 */
export interface WorkspacesPatchWorkspaceResponse {
    /**
     *
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesPatchWorkspaceResponse
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesRead200Response
 */
export interface WorkspacesRead200Response {
    /**
     *
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesRead200Response
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesRead200Response
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesReadWorkspaceResponse
 */
export interface WorkspacesReadWorkspaceResponse {
    /**
     *
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesReadWorkspaceResponse
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesReadWorkspaceWithAncestryResponse
 */
export interface WorkspacesReadWorkspaceWithAncestryResponse {
    /**
     *
     * @type {Array<WorkspacesWorkspaceAncestor>}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'ancestry': Array<WorkspacesWorkspaceAncestor>;
    /**
     *
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesReadWorkspaceWithAncestryResponse
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesUpdateWorkspaceRequest
 */
export interface WorkspacesUpdateWorkspaceRequest {
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceRequest
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceRequest
     */
    'description': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceRequest
     */
    'parent_id': string;
}
/**
 *
 * @export
 * @interface WorkspacesUpdateWorkspaceResponse
 */
export interface WorkspacesUpdateWorkspaceResponse {
    /**
     *
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesUpdateWorkspaceResponse
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesWorkspace
 */
export interface WorkspacesWorkspace {
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'parent_id'?: string;
    /**
     *
     * @type {WorkspacesWorkspaceTypes}
     * @memberof WorkspacesWorkspace
     */
    'type': WorkspacesWorkspaceTypes;
    /**
     * Workspace A
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'name': string;
    /**
     * Description of Workspace A
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'description'?: string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'created': string;
    /**
     * 2019-01-21T17:32:28Z
     * @type {string}
     * @memberof WorkspacesWorkspace
     */
    'modified': string;
}


/**
 *
 * @export
 * @interface WorkspacesWorkspaceAncestor
 */
export interface WorkspacesWorkspaceAncestor {
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspaceAncestor
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspaceAncestor
     */
    'parent_id'?: string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspaceAncestor
     */
    'name': string;
}
/**
 *
 * @export
 * @interface WorkspacesWorkspaceListResponse
 */
export interface WorkspacesWorkspaceListResponse {
    /**
     *
     * @type {OffsetPaginationMeta}
     * @memberof WorkspacesWorkspaceListResponse
     */
    'meta': OffsetPaginationMeta;
    /**
     *
     * @type {OffsetPaginationLinks}
     * @memberof WorkspacesWorkspaceListResponse
     */
    'links': OffsetPaginationLinks;
    /**
     * List of workspaces
     * @type {Array<WorkspacesWorkspace>}
     * @memberof WorkspacesWorkspaceListResponse
     */
    'data': Array<WorkspacesWorkspace>;
}
/**
 *
 * @export
 * @interface WorkspacesWorkspaceQueryRequest
 */
export interface WorkspacesWorkspaceQueryRequest {
    /**
     * List of workspace UUIDs to filter by.
     * @type {Array<string>}
     * @memberof WorkspacesWorkspaceQueryRequest
     */
    'ids': Array<string>;
    /**
     * Filter by workspace type. Supports comma-separated values (e.g. standard,ungrouped-hosts). Defaults to standard when ids are provided without explicit type.
     * @type {string}
     * @memberof WorkspacesWorkspaceQueryRequest
     */
    'type'?: string;
    /**
     * Filter by workspace name. Case-insensitive substring match by default; use * for glob patterns.
     * @type {string}
     * @memberof WorkspacesWorkspaceQueryRequest
     */
    'name'?: string;
    /**
     *
     * @type {string}
     * @memberof WorkspacesWorkspaceQueryRequest
     */
    'parent_id'?: string;
    /**
     * Include ancestor and fallback workspaces in the response.
     * @type {boolean}
     * @memberof WorkspacesWorkspaceQueryRequest
     */
    'with_ancestry'?: boolean;
}
/**
 *
 * @export
 * @enum {string}
 */

export const WorkspacesWorkspaceTypes = {
    Root: 'root',
    Default: 'default',
    Standard: 'standard',
    UngroupedHosts: 'ungrouped-hosts'
} as const;

export type WorkspacesWorkspaceTypes = typeof WorkspacesWorkspaceTypes[keyof typeof WorkspacesWorkspaceTypes];


/**
 *
 * @export
 * @enum {string}
 */

export const WorkspacesWorkspaceTypesQueryParam = {
    All: 'all',
    Root: 'root',
    Default: 'default',
    Standard: 'standard',
    UngroupedHosts: 'ungrouped-hosts'
} as const;

export type WorkspacesWorkspaceTypesQueryParam = typeof WorkspacesWorkspaceTypesQueryParam[keyof typeof WorkspacesWorkspaceTypesQueryParam];


