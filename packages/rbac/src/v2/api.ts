import { APIFactory } from '@redhat-cloud-services/javascript-clients-shared/utils';
import { ApiConfig } from '@redhat-cloud-services/javascript-clients-shared/common'
import {
    auditLogsList,
    groupsAddPrincipals,
    groupsCreate,
    groupsDestroy,
    groupsList,
    groupsListPrincipals,
    groupsRemovePrincipal,
    groupsRemovePrincipals,
    groupsRetrieve,
    groupsUpdate,
    permissionsList,
    permissionsOptions,
    principalsList,
    principalsRead,
    roleBindingsBatchCreate,
    roleBindingsList,
    roleBindingsListBySubject,
    roleBindingsUpdate,
    rolesBatchDelete,
    rolesCreate,
    rolesList,
    rolesRead,
    rolesUpdate,
    workspacesCreate,
    workspacesDelete,
    workspacesList,
    workspacesMove,
    workspacesPatch,
    workspacesQuery,
    workspacesRead,
    workspacesUpdate,

  } from './index';

const endpointList = {
      auditLogsList,
    groupsAddPrincipals,
    groupsCreate,
    groupsDestroy,
    groupsList,
    groupsListPrincipals,
    groupsRemovePrincipal,
    groupsRemovePrincipals,
    groupsRetrieve,
    groupsUpdate,
    permissionsList,
    permissionsOptions,
    principalsList,
    principalsRead,
    roleBindingsBatchCreate,
    roleBindingsList,
    roleBindingsListBySubject,
    roleBindingsUpdate,
    rolesBatchDelete,
    rolesCreate,
    rolesList,
    rolesRead,
    rolesUpdate,
    workspacesCreate,
    workspacesDelete,
    workspacesList,
    workspacesMove,
    workspacesPatch,
    workspacesQuery,
    workspacesRead,
    workspacesUpdate,


};

export const RbacClient = (BASE_PATH: string, instance?: ApiConfig) => {
  return APIFactory(BASE_PATH, endpointList, instance);
}

export default RbacClient;
