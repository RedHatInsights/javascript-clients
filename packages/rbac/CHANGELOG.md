## 10.0.2 (2026-12-16)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.24

## 10.0.1 (2026-12-14)

### 🩹 Fixes

- **deps:** update dependency axios to ^1.22.0 ([#682](https://github.com/RedHatInsights/javascript-clients/pull/682))

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.23

# 10.0.0 (2026-12-07)

### 🚀 Features

- ⚠️  **@redhat-cloud-services/rbac-client:** regenerate RBAC client for SAT API ([#680](https://github.com/RedHatInsights/javascript-clients/pull/680))

### ⚠️  Breaking Changes

- **@redhat-cloud-services/rbac-client:** regenerate RBAC client for SAT API  ([#680](https://github.com/RedHatInsights/javascript-clients/pull/680))
  V2 types WorkspacesPagination and WorkspacesCreate400Response were removed.
  * fix(@redhat-cloud-services/rbac-client): correct generated calls and union types
  Preserve positional options and optional arguments, and render OpenAPI anyOf schemas as unions. Add focused RBAC regression tests.
  * fix(@redhat-cloud-services/rbac-client): build shared package before unit tests"
  R050	packages/rbac/jest.config.ts	packages/rbac/jest.config.js
  M	packages/rbac/project.json
  M	packages/rbac/src/.openapi-generator/FILES
  M	packages/rbac/src/AddPrincipalToGroup/index.ts
  M	packages/rbac/src/AddRoleToGroup/index.ts
  M	packages/rbac/src/CreateCrossAccountRequests/index.ts
  M	packages/rbac/src/CreateGroup/index.ts
  M	packages/rbac/src/CreateRole/index.ts
  M	packages/rbac/src/DeleteGroup/index.ts
  M	packages/rbac/src/DeletePrincipalFromGroup/index.ts
  M	packages/rbac/src/DeleteRole/index.ts
  M	packages/rbac/src/DeleteRoleFromGroup/index.ts
  M	packages/rbac/src/GetAuditlogs/index.ts
  M	packages/rbac/src/GetCrossAccountRequest/index.ts
  M	packages/rbac/src/GetGroup/index.ts
  M	packages/rbac/src/GetOpenAPISpec/index.ts
  M	packages/rbac/src/GetPrincipalAccess/index.ts
  M	packages/rbac/src/GetPrincipalsFromGroup/index.ts
  M	packages/rbac/src/GetRole/index.ts
  M	packages/rbac/src/GetRoleAccess/index.ts
  M	packages/rbac/src/GetStatus/index.ts
  M	packages/rbac/src/ListCrossAccountRequests/index.ts
  M	packages/rbac/src/ListGroups/index.ts
  M	packages/rbac/src/ListPermissionOptions/index.ts
  M	packages/rbac/src/ListPermissions/index.ts
  M	packages/rbac/src/ListPrincipals/index.ts
  M	packages/rbac/src/ListRoles/index.ts
  M	packages/rbac/src/ListRolesForGroup/index.ts
  A	packages/rbac/src/OptInEligibility/index.ts
  A	packages/rbac/src/OptInStatus/index.ts
  A	packages/rbac/src/OptInUpdate/index.ts
  M	packages/rbac/src/PatchCrossAccountRequest/index.ts
  M	packages/rbac/src/PatchRole/index.ts
  M	packages/rbac/src/PutCrossAccountRequest/index.ts
  M	packages/rbac/src/UpdateGroup/index.ts
  M	packages/rbac/src/UpdateRole/index.ts
  M	packages/rbac/src/api.ts
  M	packages/rbac/src/index.ts
  M	packages/rbac/src/types/index.ts
  M	packages/rbac/src/v2/.openapi-generator/FILES
  A	packages/rbac/src/v2/AuditLogsList/index.ts
  A	packages/rbac/src/v2/GroupsAddPrincipals/index.ts
  A	packages/rbac/src/v2/GroupsCreate/index.ts
  A	packages/rbac/src/v2/GroupsDestroy/index.ts
  A	packages/rbac/src/v2/GroupsList/index.ts
  A	packages/rbac/src/v2/GroupsListPrincipals/index.ts
  A	packages/rbac/src/v2/GroupsRemovePrincipal/index.ts
  A	packages/rbac/src/v2/GroupsRemovePrincipals/index.ts
  A	packages/rbac/src/v2/GroupsRetrieve/index.ts
  A	packages/rbac/src/v2/GroupsUpdate/index.ts
  A	packages/rbac/src/v2/PermissionsList/index.ts
  A	packages/rbac/src/v2/PermissionsOptions/index.ts
  A	packages/rbac/src/v2/PrincipalsList/index.ts
  A	packages/rbac/src/v2/PrincipalsRead/index.ts
  M	packages/rbac/src/v2/RoleBindingsBatchCreate/index.ts
  M	packages/rbac/src/v2/RoleBindingsList/index.ts
  M	packages/rbac/src/v2/RoleBindingsListBySubject/index.ts
  M	packages/rbac/src/v2/RoleBindingsUpdate/index.ts
  M	packages/rbac/src/v2/RolesBatchDelete/index.ts
  M	packages/rbac/src/v2/RolesCreate/index.ts
  M	packages/rbac/src/v2/RolesList/index.ts
  M	packages/rbac/src/v2/RolesRead/index.ts
  M	packages/rbac/src/v2/RolesUpdate/index.ts
  M	packages/rbac/src/v2/WorkspacesCreate/index.ts
  M	packages/rbac/src/v2/WorkspacesDelete/index.ts
  M	packages/rbac/src/v2/WorkspacesList/index.ts
  M	packages/rbac/src/v2/WorkspacesMove/index.ts
  M	packages/rbac/src/v2/WorkspacesPatch/index.ts
  A	packages/rbac/src/v2/WorkspacesQuery/index.ts
  M	packages/rbac/src/v2/WorkspacesRead/index.ts
  M	packages/rbac/src/v2/WorkspacesUpdate/index.ts
  M	packages/rbac/src/v2/api.ts
  M	packages/rbac/src/v2/index.ts
  M	packages/rbac/src/v2/types/index.ts
  A	packages/rbac/tests/param-creators.test.ts
  M	packages/rbac/tsconfig.spec.json
  M	src/main/resources/typescript-axios-webpack-module-federation/coreApi.mustache
  M	src/main/resources/typescript-axios-webpack-module-federation/indexTypes.mustache
  M	src/main/resources/typescript-axios-webpack-module-federation/model.mustache
  A	src/main/resources/typescript-axios-webpack-module-federation/modelAnyOf.mustache

### ❤️ Thank You

- alex @aferd

## 9.0.18 (2026-11-12)

### 🩹 Fixes

- **deps:** update npm minor and patch dependencies ([#654](https://github.com/RedHatInsights/javascript-clients/pull/654))

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.22

## 9.0.17 (2026-10-21)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.21

## 9.0.16 (2026-10-09)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.20

## 9.0.15 (2026-10-06)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.19

## 9.0.14 (2026-09-29)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.18

## 9.0.13 (2026-09-21)

### 🩹 Fixes

- **deps:** update npm minor and patch dependencies ([#601](https://github.com/RedHatInsights/javascript-clients/pull/601))

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.17

### ❤️ Thank You

- Charles Mulder @charlesmulder

## 9.0.12 (2026-09-04)

### 🩹 Fixes

- **deps:** bump the production-dependencies group with 2 updates ([#568](https://github.com/RedHatInsights/javascript-clients/pull/568))

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.16

## 9.0.11 (2026-08-14)

### 🩹 Fixes

- **clients:** declare axios dependency in generated client packages ([c96b375f](https://github.com/RedHatInsights/javascript-clients/commit/c96b375f))

### ❤️ Thank You

- Charles Mulder @charlesmulder

## 9.0.10 (2026-08-14)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.15

## 9.0.9 (2026-07-28)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.14

## 9.0.8 (2026-07-21)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.13

## 9.0.7 (2026-07-13)

### 🚀 Features

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([#506](https://github.com/RedHatInsights/javascript-clients/pull/506))

### ⚠️  Breaking Changes

- **rbac:** regenerate v2 client from latest openapi spec  ([#506](https://github.com/RedHatInsights/javascript-clients/pull/506))

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.12

### ❤️ Thank You

- Claude Opus 4.6 (1M context)
- Riccardo Forina

## 9.0.2 (2026-05-29)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.7

## 9.0.1 (2026-04-29)

### 🧱 Updated Dependencies

- Updated @redhat-cloud-services/javascript-clients-shared to 2.0.6

# 9.0.0 (2026-04-09)

### 🚀 Features

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([51be5652](https://github.com/RedHatInsights/javascript-clients/commit/51be5652))

### ⚠️  Breaking Changes

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([51be5652](https://github.com/RedHatInsights/javascript-clients/commit/51be5652))

### ❤️ Thank You

- Riccardo Forina

# 8.0.0 (2026-03-30)

### 🚀 Features

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([1527cc58](https://github.com/RedHatInsights/javascript-clients/commit/1527cc58))

### ⚠️  Breaking Changes

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([1527cc58](https://github.com/RedHatInsights/javascript-clients/commit/1527cc58))

### ❤️ Thank You

- Riccardo Forina

# 7.0.0 (2026-03-12)

### 🚀 Features

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([9f565a62](https://github.com/RedHatInsights/javascript-clients/commit/9f565a62))

### ⚠️  Breaking Changes

- ⚠️  **rbac:** regenerate v2 client from latest openapi spec ([9f565a62](https://github.com/RedHatInsights/javascript-clients/commit/9f565a62))

### ❤️ Thank You

- Riccardo Forina

# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [4.2.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-4.1.0...@redhat-cloud-services/rbac-client-4.2.0) (2025-09-24)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `2.0.1`

### Features

* **rbac:** release rbac client on 25-09-18 ([#383](https://github.com/RedHatInsights/javascript-clients/issues/383)) ([87e3e43](https://github.com/RedHatInsights/javascript-clients/commit/87e3e43828bbbab83c309178cb86222221e848eb))


### Bug Fixes

* security patch for axios ([4da4eb9](https://github.com/RedHatInsights/javascript-clients/commit/4da4eb95e285c17023e618bb5fc17e184dc6b227))

## [4.2.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-4.1.0...@redhat-cloud-services/rbac-client-4.2.0) (2025-09-18)


### Features

* **rbac:** release rbac client on 25-09-18 ([#383](https://github.com/RedHatInsights/javascript-clients/issues/383)) ([87e3e43](https://github.com/RedHatInsights/javascript-clients/commit/87e3e43828bbbab83c309178cb86222221e848eb))

## [4.1.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-4.0.2...@redhat-cloud-services/rbac-client-4.1.0) (2025-09-05)


### Features

* **rbacv2:** release new version of rbac client with role binding ([b6a2787](https://github.com/RedHatInsights/javascript-clients/commit/b6a27874c8a870be61fc950a0b0b7efbc5ce092f))

## [4.0.2](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-4.0.1...@redhat-cloud-services/rbac-client-4.0.2) (2025-06-30)

## [4.0.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-4.0.0...@redhat-cloud-services/rbac-client-4.0.1) (2025-01-28)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `2.0.0`
## [4.0.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.5...@redhat-cloud-services/rbac-client-4.0.0) (2025-01-11)


### ⚠ BREAKING CHANGES

* Update rbac-client to use new builder

### Features

* Update rbac-client to use new builder ([16c9317](https://github.com/RedHatInsights/javascript-clients/commit/16c931723722883d5461b9d819947850ccec32a3))

## [3.0.5](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.4...@redhat-cloud-services/rbac-client-3.0.5) (2025-01-06)

## [3.0.4](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.3...@redhat-cloud-services/rbac-client-3.0.4) (2024-12-12)

## [3.0.3](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.2...@redhat-cloud-services/rbac-client-3.0.3) (2024-12-09)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `1.2.7`
## [3.0.2](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.1...@redhat-cloud-services/rbac-client-3.0.2) (2024-12-02)

## [3.0.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-3.0.0...@redhat-cloud-services/rbac-client-3.0.1) (2024-11-21)

## [2.2.11](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.10...@redhat-cloud-services/rbac-client-2.2.11) (2024-11-18)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `1.2.6`
## [2.2.10](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.9...@redhat-cloud-services/rbac-client-2.2.10) (2024-11-18)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `1.2.5`
## [2.2.9](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.8...@redhat-cloud-services/rbac-client-2.2.9) (2024-11-06)

## [2.2.8](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.7...@redhat-cloud-services/rbac-client-2.2.8) (2024-10-31)

## [2.2.7](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.6...@redhat-cloud-services/rbac-client-2.2.7) (2024-10-23)

## [2.2.6](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.5...@redhat-cloud-services/rbac-client-2.2.6) (2024-10-15)

## [2.2.5](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.4...@redhat-cloud-services/rbac-client-2.2.5) (2024-09-26)

## [2.2.4](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.3...@redhat-cloud-services/rbac-client-2.2.4) (2024-09-20)

## [2.2.3](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.2...@redhat-cloud-services/rbac-client-2.2.3) (2024-09-19)

## [2.2.2](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.1...@redhat-cloud-services/rbac-client-2.2.2) (2024-08-31)

## [2.2.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.2.0...@redhat-cloud-services/rbac-client-2.2.1) (2024-08-15)

## [2.2.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.1.0...@redhat-cloud-services/rbac-client-2.2.0) (2024-08-05)


### Features

* generate rbac v2 spec ([3365ebe](https://github.com/RedHatInsights/javascript-clients/commit/3365ebe812f8e942ce2dda41c95f9e7b10e16aae))

## [2.1.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.4...@redhat-cloud-services/rbac-client-2.1.0) (2024-08-05)


### Features

* add client-generator executor for all clients ([#269](https://github.com/RedHatInsights/javascript-clients/issues/269)) ([dc4b6a9](https://github.com/RedHatInsights/javascript-clients/commit/dc4b6a91dd47e5407812157f0b8efde22eb22ef1))

## [2.0.4](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.3...@redhat-cloud-services/rbac-client-2.0.4) (2024-07-04)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `1.2.4`
## [2.0.3](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.2...@redhat-cloud-services/rbac-client-2.0.3) (2024-06-19)

### Dependency Updates

* `@redhat-cloud-services/javascript-clients-shared` updated to version `1.2.3`
## [2.0.2](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.1...@redhat-cloud-services/rbac-client-2.0.2) (2024-06-10)

## [2.0.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.0...@redhat-cloud-services/rbac-client-2.0.1) (2024-06-10)

## [2.1.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-2.0.0...@redhat-cloud-services/rbac-client-2.1.0) (2024-06-07)


### Features

* convert rbac-client to new generator ([158f4a5](https://github.com/RedHatInsights/javascript-clients/commit/158f4a53bf23d9a7cd40a902df6a64cbfe37d7e0))

## [1.4.5](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.4.4...@redhat-cloud-services/rbac-client-1.4.5) (2024-05-31)


### Bug Fixes

* apply fixed template import paths ([4d389ef](https://github.com/RedHatInsights/javascript-clients/commit/4d389ef15abf07a4ac24e6ff6656e39cb9789889))

## [1.4.4](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.4.3...@redhat-cloud-services/rbac-client-1.4.4) (2024-05-28)

## [1.4.3](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.4.2...@redhat-cloud-services/rbac-client-1.4.3) (2024-05-09)

## [1.4.2](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.4.1...@redhat-cloud-services/rbac-client-1.4.2) (2024-05-02)

## [1.4.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.4.0...@redhat-cloud-services/rbac-client-1.4.1) (2024-05-02)

## [1.4.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.5...@redhat-cloud-services/rbac-client-1.4.0) (2024-04-23)


### Features

* add new exec for old output ([79ee044](https://github.com/RedHatInsights/javascript-clients/commit/79ee044c77d216c71a5040405017a0a1d422cf90))

## [1.3.5](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.4...@redhat-cloud-services/rbac-client-1.3.5) (2024-04-19)


### Bug Fixes

* **rbac:** trigger deploy ([4184d26](https://github.com/RedHatInsights/javascript-clients/commit/4184d260415f9ff847db1305db1efdb6e2179fa5))

## [1.3.4](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.3...@redhat-cloud-services/rbac-client-1.3.4) (2024-04-19)


### Bug Fixes

* revert client output to match previous versions ([734a2e2](https://github.com/RedHatInsights/javascript-clients/commit/734a2e22d1464892ca1fb3114b366435c90d1110))
* update rbac executor and GH actions ([63394c7](https://github.com/RedHatInsights/javascript-clients/commit/63394c7cb2042d834280580095be3ea98abaa29e))

## [1.3.3](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.2...@redhat-cloud-services/rbac-client-1.3.3) (2024-04-03)

## [1.3.2](https://github.com/Hyperkid123/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.1...@redhat-cloud-services/rbac-client-1.3.2) (2024-04-03)

## [1.3.1](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.3.0...@redhat-cloud-services/rbac-client-1.3.1) (2024-04-02)


### Bug Fixes

* add missing spec files to each client ([d68e2ae](https://github.com/RedHatInsights/javascript-clients/commit/d68e2ae5d7d21f03cb60181c19ea12f18e9989b6))

## [1.3.0](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.2.13...@redhat-cloud-services/rbac-client-1.3.0) (2024-02-16)


### Features

* add nx and GH actions support ([f744511](https://github.com/RedHatInsights/javascript-clients/commit/f744511308bf530dd53724792939e133c8d7cf22))

## [1.2.14](https://github.com/RedHatInsights/javascript-clients/compare/@redhat-cloud-services/rbac-client-1.2.13...@redhat-cloud-services/rbac-client-1.2.14) (2024-02-02)

# Changelog