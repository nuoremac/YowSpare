/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCommercialPlanCatalogResponse } from '../models/ApiResponseCommercialPlanCatalogResponse';
import type { ApiResponseCommercialSubscriptionCatalogResponse } from '../models/ApiResponseCommercialSubscriptionCatalogResponse';
import type { ApiResponseListOrganizationServiceCatalogResponse } from '../models/ApiResponseListOrganizationServiceCatalogResponse';
import type { ApiResponseListOrganizationServicePackResponse } from '../models/ApiResponseListOrganizationServicePackResponse';
import type { ApiResponseOrganizationCommercialSubscriptionResponse } from '../models/ApiResponseOrganizationCommercialSubscriptionResponse';
import type { ApiResponseOrganizationServicesResponse } from '../models/ApiResponseOrganizationServicesResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { ApplyCommercialSubscriptionRequest } from '../models/ApplyCommercialSubscriptionRequest';
import type { SaveCommercialPlanRequest } from '../models/SaveCommercialPlanRequest';
import type { SubscribeOrganizationServiceRequest } from '../models/SubscribeOrganizationServiceRequest';
import type { UpdateOrganizationServiceQuotaRequest } from '../models/UpdateOrganizationServiceQuotaRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrganizationServiceControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static getOrganizationServices(
        organizationId: string,
    ): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/services',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static subscribe3(
        organizationId: string,
        requestBody: SubscribeOrganizationServiceRequest,
    ): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/services',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseOrganizationCommercialSubscriptionResponse OK
     * @throws ApiError
     */
    public static applyCommercialSubscription(
        organizationId: string,
        requestBody: ApplyCommercialSubscriptionRequest,
    ): CancelablePromise<ApiResponseOrganizationCommercialSubscriptionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/commercial-subscriptions',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCommercialPlanCatalogResponse OK
     * @throws ApiError
     */
    public static createCommercialPlan(
        requestBody: SaveCommercialPlanRequest,
    ): CancelablePromise<ApiResponseCommercialPlanCatalogResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/commercial-subscriptions/plans',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param serviceCode
     * @param requestBody
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static updateQuota(
        organizationId: string,
        serviceCode: string,
        requestBody: UpdateOrganizationServiceQuotaRequest,
    ): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/organizations/{organizationId}/services/{serviceCode}/quota',
            path: {
                'organizationId': organizationId,
                'serviceCode': serviceCode,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param planCode
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteCommercialPlan(
        planCode: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/organizations/commercial-subscriptions/plans/{planCode}',
            path: {
                'planCode': planCode,
            },
        });
    }
    /**
     * @param planCode
     * @param requestBody
     * @returns ApiResponseCommercialPlanCatalogResponse OK
     * @throws ApiError
     */
    public static updateCommercialPlan(
        planCode: string,
        requestBody: SaveCommercialPlanRequest,
    ): CancelablePromise<ApiResponseCommercialPlanCatalogResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/organizations/commercial-subscriptions/plans/{planCode}',
            path: {
                'planCode': planCode,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOrganizationServicePackResponse OK
     * @throws ApiError
     */
    public static listPacks(): CancelablePromise<ApiResponseListOrganizationServicePackResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/services/packs',
        });
    }
    /**
     * @returns ApiResponseListOrganizationServiceCatalogResponse OK
     * @throws ApiError
     */
    public static listCatalog(): CancelablePromise<ApiResponseListOrganizationServiceCatalogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/services/catalog',
        });
    }
    /**
     * @returns ApiResponseCommercialSubscriptionCatalogResponse OK
     * @throws ApiError
     */
    public static listCommercialSubscriptionCatalog(): CancelablePromise<ApiResponseCommercialSubscriptionCatalogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/commercial-subscriptions/catalog',
        });
    }
    /**
     * @param organizationId
     * @param serviceCode
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static unsubscribe3(
        organizationId: string,
        serviceCode: string,
    ): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/organizations/{organizationId}/services/{serviceCode}',
            path: {
                'organizationId': organizationId,
                'serviceCode': serviceCode,
            },
        });
    }
}
