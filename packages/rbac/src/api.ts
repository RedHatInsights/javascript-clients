import { APIFactory } from '@redhat-cloud-services/javascript-clients-shared/utils';
import { ApiConfig } from '@redhat-cloud-services/javascript-clients-shared/common'
import {
    addPrincipalToGroup,
    addRoleToGroup,
    createCrossAccountRequests,
    createGroup,
    createRole,
    deleteGroup,
    deletePrincipalFromGroup,
    deleteRole,
    deleteRoleFromGroup,
    getAuditlogs,
    getCrossAccountRequest,
    getGroup,
    getOpenAPISpec,
    getPrincipalAccess,
    getPrincipalsFromGroup,
    getRole,
    getRoleAccess,
    getStatus,
    listCrossAccountRequests,
    listGroups,
    listPermissionOptions,
    listPermissions,
    listPrincipals,
    listRoles,
    listRolesForGroup,
    optInEligibility,
    optInStatus,
    optInUpdate,
    patchCrossAccountRequest,
    patchRole,
    putCrossAccountRequest,
    updateGroup,
    updateRole,

  } from './index';

const endpointList = {
      addPrincipalToGroup,
    addRoleToGroup,
    createCrossAccountRequests,
    createGroup,
    createRole,
    deleteGroup,
    deletePrincipalFromGroup,
    deleteRole,
    deleteRoleFromGroup,
    getAuditlogs,
    getCrossAccountRequest,
    getGroup,
    getOpenAPISpec,
    getPrincipalAccess,
    getPrincipalsFromGroup,
    getRole,
    getRoleAccess,
    getStatus,
    listCrossAccountRequests,
    listGroups,
    listPermissionOptions,
    listPermissions,
    listPrincipals,
    listRoles,
    listRolesForGroup,
    optInEligibility,
    optInStatus,
    optInUpdate,
    patchCrossAccountRequest,
    patchRole,
    putCrossAccountRequest,
    updateGroup,
    updateRole,


};

export const RbacClient = (BASE_PATH: string, instance?: ApiConfig) => {
  return APIFactory(BASE_PATH, endpointList, instance);
}

export default RbacClient;
