/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOperationalPolicyResponse } from '../models/ApiResponseOperationalPolicyResponse';
import type { UpsertOperationalPolicyRequest } from '../models/UpsertOperationalPolicyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalPolicyControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseOperationalPolicyResponse OK
     * @throws ApiError
     */
    public static organizationPolicy(
        organizationId: string,
    ): CancelablePromise<ApiResponseOperationalPolicyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/settings/organizations/{organizationId}/operational-policy',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseOperationalPolicyResponse OK
     * @throws ApiError
     */
    public static upsertOrganizationPolicy(
        organizationId: string,
        requestBody: UpsertOperationalPolicyRequest,
    ): CancelablePromise<ApiResponseOperationalPolicyResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/settings/organizations/{organizationId}/operational-policy',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseOperationalPolicyResponse OK
     * @throws ApiError
     */
    public static agencyPolicy(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseOperationalPolicyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/settings/organizations/{organizationId}/agencies/{agencyId}/operational-policy',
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
     * @returns ApiResponseOperationalPolicyResponse OK
     * @throws ApiError
     */
    public static upsertAgencyPolicy(
        organizationId: string,
        agencyId: string,
        requestBody: UpsertOperationalPolicyRequest,
    ): CancelablePromise<ApiResponseOperationalPolicyResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/settings/organizations/{organizationId}/agencies/{agencyId}/operational-policy',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
