/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListOperationalResponsibilityResponse } from '../models/ApiResponseListOperationalResponsibilityResponse';
import type { ApiResponseOperationalResponsibilityResponse } from '../models/ApiResponseOperationalResponsibilityResponse';
import type { ApiResponseOperationalSiteProfileResponse } from '../models/ApiResponseOperationalSiteProfileResponse';
import type { ApiResponseOperationalSiteReadinessView } from '../models/ApiResponseOperationalSiteReadinessView';
import type { AssignOperationalResponsibilityRequest } from '../models/AssignOperationalResponsibilityRequest';
import type { UpsertOperationalSiteProfileRequest } from '../models/UpsertOperationalSiteProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalSiteGovernanceControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseOperationalSiteProfileResponse OK
     * @throws ApiError
     */
    public static getSiteProfile(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseOperationalSiteProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-profile',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseOperationalSiteProfileResponse OK
     * @throws ApiError
     */
    public static upsertSiteProfile(
        organizationId: string,
        agencyId: string,
        requestBody: UpsertOperationalSiteProfileRequest,
    ): CancelablePromise<ApiResponseOperationalSiteProfileResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-profile',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @param physicalSpaceId
     * @returns ApiResponseListOperationalResponsibilityResponse OK
     * @throws ApiError
     */
    public static listResponsibilities(
        organizationId: string,
        agencyId: string,
        physicalSpaceId?: string,
    ): CancelablePromise<ApiResponseListOperationalResponsibilityResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-responsibilities',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            query: {
                'physicalSpaceId': physicalSpaceId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseOperationalResponsibilityResponse OK
     * @throws ApiError
     */
    public static assignResponsibility(
        organizationId: string,
        agencyId: string,
        requestBody: AssignOperationalResponsibilityRequest,
    ): CancelablePromise<ApiResponseOperationalResponsibilityResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-responsibilities',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseOperationalSiteReadinessView OK
     * @throws ApiError
     */
    public static readiness(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseOperationalSiteReadinessView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-readiness',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}
