/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyOperationalPilotageView } from '../models/ApiResponseAgencyOperationalPilotageView';
import type { ApiResponseAssetProfileResponse } from '../models/ApiResponseAssetProfileResponse';
import type { ApiResponseDocumentReviewResponse } from '../models/ApiResponseDocumentReviewResponse';
import type { ApiResponseGeneralizedInventoryCampaignResponse } from '../models/ApiResponseGeneralizedInventoryCampaignResponse';
import type { ApiResponseListTimelineEntryView } from '../models/ApiResponseListTimelineEntryView';
import type { ApiResponseOperationalComplianceOverview } from '../models/ApiResponseOperationalComplianceOverview';
import type { ApiResponseOrganizationOperationalPilotageView } from '../models/ApiResponseOrganizationOperationalPilotageView';
import type { ApproveDocumentRequest } from '../models/ApproveDocumentRequest';
import type { CommissionAssetRequest } from '../models/CommissionAssetRequest';
import type { CommissionSiteRequest } from '../models/CommissionSiteRequest';
import type { PrepareInventoryCampaignRequest } from '../models/PrepareInventoryCampaignRequest';
import type { RetireAssetRequest } from '../models/RetireAssetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalExcellenceControllerService {
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static retireAsset1(
        resourceId: string,
        requestBody: RetireAssetRequest,
    ): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/resources/{resourceId}/retire',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static commissionAsset(
        resourceId: string,
        requestBody: CommissionAssetRequest,
    ): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/resources/{resourceId}/commission',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseGeneralizedInventoryCampaignResponse OK
     * @throws ApiError
     */
    public static prepareInventoryCampaign(
        organizationId: string,
        requestBody: PrepareInventoryCampaignRequest,
    ): CancelablePromise<ApiResponseGeneralizedInventoryCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/inventory-campaigns/prepare',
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
     * @param requestBody
     * @returns ApiResponseAgencyOperationalPilotageView OK
     * @throws ApiError
     */
    public static commissionSite(
        organizationId: string,
        agencyId: string,
        requestBody: CommissionSiteRequest,
    ): CancelablePromise<ApiResponseAgencyOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/agencies/{agencyId}/commission-site',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param documentLinkId
     * @param requestBody
     * @returns ApiResponseDocumentReviewResponse OK
     * @throws ApiError
     */
    public static approveDocument(
        documentLinkId: string,
        requestBody: ApproveDocumentRequest,
    ): CancelablePromise<ApiResponseDocumentReviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/documents/{documentLinkId}/approve',
            path: {
                'documentLinkId': documentLinkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param limit
     * @returns ApiResponseListTimelineEntryView OK
     * @throws ApiError
     */
    public static timeline(
        organizationId: string,
        limit: number = 50,
    ): CancelablePromise<ApiResponseListTimelineEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/timeline',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseOrganizationOperationalPilotageView OK
     * @throws ApiError
     */
    public static organizationPilotage(
        organizationId: string,
    ): CancelablePromise<ApiResponseOrganizationOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/pilotage',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseOperationalComplianceOverview OK
     * @throws ApiError
     */
    public static compliance(
        organizationId: string,
    ): CancelablePromise<ApiResponseOperationalComplianceOverview> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/compliance',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseAgencyOperationalPilotageView OK
     * @throws ApiError
     */
    public static agencyPilotage(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseAgencyOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/agencies/{agencyId}/pilotage',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}
