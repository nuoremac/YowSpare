/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAdministrationGeneralOptionsResponse } from '../models/ApiResponseAdministrationGeneralOptionsResponse';
import type { ApiResponseAdministrationRoleResponse } from '../models/ApiResponseAdministrationRoleResponse';
import type { ApiResponseAdministrationUserRoleAssignmentResponse } from '../models/ApiResponseAdministrationUserRoleAssignmentResponse';
import type { ApiResponseAdministrativePlatformOptionsResponse } from '../models/ApiResponseAdministrativePlatformOptionsResponse';
import type { ApiResponseAgencyResponse } from '../models/ApiResponseAgencyResponse';
import type { ApiResponseBusinessActorResponse } from '../models/ApiResponseBusinessActorResponse';
import type { ApiResponseListAdministrationAuditResponse } from '../models/ApiResponseListAdministrationAuditResponse';
import type { ApiResponseListAdministrationPermissionResponse } from '../models/ApiResponseListAdministrationPermissionResponse';
import type { ApiResponseListAdministrationRoleResponse } from '../models/ApiResponseListAdministrationRoleResponse';
import type { ApiResponseListAdministrationUserResponse } from '../models/ApiResponseListAdministrationUserResponse';
import type { ApiResponseListAdministrationUserRoleAssignmentResponse } from '../models/ApiResponseListAdministrationUserRoleAssignmentResponse';
import type { ApiResponseListAdministrativeRoleTemplateResponse } from '../models/ApiResponseListAdministrativeRoleTemplateResponse';
import type { ApiResponseListAgencyResponse } from '../models/ApiResponseListAgencyResponse';
import type { ApiResponseListBusinessActorResponse } from '../models/ApiResponseListBusinessActorResponse';
import type { ApiResponseListOrganizationResponse } from '../models/ApiResponseListOrganizationResponse';
import type { ApiResponseOrganizationResponse } from '../models/ApiResponseOrganizationResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { AssignAdministrativeRoleRequest } from '../models/AssignAdministrativeRoleRequest';
import type { CloneAdministrativeRoleRequest } from '../models/CloneAdministrativeRoleRequest';
import type { CreateAdministrativeRoleRequest } from '../models/CreateAdministrativeRoleRequest';
import type { GovernanceActionRequest } from '../models/GovernanceActionRequest';
import type { ReplaceRolePermissionsRequest } from '../models/ReplaceRolePermissionsRequest';
import type { UpdateAdministrativeGeneralOptionsRequest } from '../models/UpdateAdministrativeGeneralOptionsRequest';
import type { UpdateAdministrativePlatformOptionsRequest } from '../models/UpdateAdministrativePlatformOptionsRequest';
import type { UpdateAdministrativeRoleRequest } from '../models/UpdateAdministrativeRoleRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdministrationControllerService {
    /**
     * @returns ApiResponseAdministrativePlatformOptionsResponse OK
     * @throws ApiError
     */
    public static getPlatformOptions(): CancelablePromise<ApiResponseAdministrativePlatformOptionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/settings/platform-options',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAdministrativePlatformOptionsResponse OK
     * @throws ApiError
     */
    public static updatePlatformOptions(
        requestBody: UpdateAdministrativePlatformOptionsRequest,
    ): CancelablePromise<ApiResponseAdministrativePlatformOptionsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/settings/platform-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAdministrationGeneralOptionsResponse OK
     * @throws ApiError
     */
    public static getGeneralOptions(): CancelablePromise<ApiResponseAdministrationGeneralOptionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/settings/general-options',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAdministrationGeneralOptionsResponse OK
     * @throws ApiError
     */
    public static updateGeneralOptions(
        requestBody: UpdateAdministrativeGeneralOptionsRequest,
    ): CancelablePromise<ApiResponseAdministrationGeneralOptionsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/settings/general-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param roleId
     * @param requestBody
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static replaceRolePermissions(
        roleId: string,
        requestBody: ReplaceRolePermissionsRequest,
    ): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/roles/{roleId}/permissions',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param userId
     * @returns ApiResponseListAdministrationUserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static listUserRoles(
        userId: string,
    ): CancelablePromise<ApiResponseListAdministrationUserRoleAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/users/{userId}/roles',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @param requestBody
     * @returns ApiResponseAdministrationUserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static assignRole1(
        userId: string,
        requestBody: AssignAdministrativeRoleRequest,
    ): CancelablePromise<ApiResponseAdministrationUserRoleAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/users/{userId}/roles',
            path: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static listRoles1(): CancelablePromise<ApiResponseListAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/roles',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static createRole1(
        requestBody: CreateAdministrativeRoleRequest,
    ): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param roleId
     * @param requestBody
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static cloneRole(
        roleId: string,
        requestBody: CloneAdministrativeRoleRequest,
    ): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles/{roleId}/clone',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static provisionDefaultRoles(): CancelablePromise<ApiResponseListAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles/defaults',
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static governOrganization(
        organizationId: string,
        requestBody: GovernanceActionRequest,
    ): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/organizations/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param businessActorId
     * @param requestBody
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static governBusinessActor(
        businessActorId: string,
        requestBody: GovernanceActionRequest,
    ): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/business-actors/{businessActorId}',
            path: {
                'businessActorId': businessActorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static governAgency(
        agencyId: string,
        requestBody: GovernanceActionRequest,
    ): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/agencies/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param roleId
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static getRole(
        roleId: string,
    ): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * @param roleId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteRole(
        roleId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * @param roleId
     * @param requestBody
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static updateRole(
        roleId: string,
        requestBody: UpdateAdministrativeRoleRequest,
    ): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationUserResponse OK
     * @throws ApiError
     */
    public static listUsers(): CancelablePromise<ApiResponseListAdministrationUserResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/users',
        });
    }
    /**
     * @returns ApiResponseListAdministrativeRoleTemplateResponse OK
     * @throws ApiError
     */
    public static listRoleTemplates(): CancelablePromise<ApiResponseListAdministrativeRoleTemplateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/role-templates',
        });
    }
    /**
     * @returns ApiResponseListAdministrationPermissionResponse OK
     * @throws ApiError
     */
    public static listPermissions(): CancelablePromise<ApiResponseListAdministrationPermissionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/permissions',
        });
    }
    /**
     * @param status
     * @returns ApiResponseListOrganizationResponse OK
     * @throws ApiError
     */
    public static listGovernedOrganizations(
        status?: string,
    ): CancelablePromise<ApiResponseListOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/organizations',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param status
     * @returns ApiResponseListBusinessActorResponse OK
     * @throws ApiError
     */
    public static listBusinessActors(
        status?: string,
    ): CancelablePromise<ApiResponseListBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/business-actors',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param organizationId
     * @param status
     * @returns ApiResponseListAgencyResponse OK
     * @throws ApiError
     */
    public static listGovernedAgencies(
        organizationId?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListAgencyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/agencies',
            query: {
                'organizationId': organizationId,
                'status': status,
            },
        });
    }
    /**
     * @param limit
     * @returns ApiResponseListAdministrationAuditResponse OK
     * @throws ApiError
     */
    public static listAudit(
        limit: number = 50,
    ): CancelablePromise<ApiResponseListAdministrationAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/audit',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @param userId
     * @param assignmentId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static revokeRole(
        userId: string,
        assignmentId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/administration/users/{userId}/roles/{assignmentId}',
            path: {
                'userId': userId,
                'assignmentId': assignmentId,
            },
        });
    }
}
