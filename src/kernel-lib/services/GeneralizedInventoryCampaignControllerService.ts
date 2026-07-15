/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCampaignResponse } from '../models/ApiResponseCampaignResponse';
import type { ApiResponseListCampaignResponse } from '../models/ApiResponseListCampaignResponse';
import type { PlanCampaignRequest } from '../models/PlanCampaignRequest';
import type { SubmitCampaignRequest } from '../models/SubmitCampaignRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GeneralizedInventoryCampaignControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListCampaignResponse OK
     * @throws ApiError
     */
    public static list30(
        organizationId: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListCampaignResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static plan(
        organizationId: string,
        requestBody: PlanCampaignRequest,
    ): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param campaignId
     * @param requestBody
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static submit4(
        campaignId: string,
        requestBody: SubmitCampaignRequest,
    ): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/submit',
            path: {
                'campaignId': campaignId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param campaignId
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static start(
        campaignId: string,
    ): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/start',
            path: {
                'campaignId': campaignId,
            },
        });
    }
    /**
     * @param campaignId
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static approve4(
        campaignId: string,
    ): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/approve',
            path: {
                'campaignId': campaignId,
            },
        });
    }
}
