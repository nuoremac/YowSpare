/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseGeneralizedInventoryView } from '../models/ApiResponseGeneralizedInventoryView';
import type { ApiResponseOperationalSiteView } from '../models/ApiResponseOperationalSiteView';
import type { ApiResponseServiceWorkspaceView } from '../models/ApiResponseServiceWorkspaceView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalWorkspaceControllerService {
    /**
     * @param warehouseId
     * @returns ApiResponseOperationalSiteView OK
     * @throws ApiError
     */
    public static warehouseOperationalSite(
        warehouseId: string,
    ): CancelablePromise<ApiResponseOperationalSiteView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/operational-site',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @param warehouseId
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static warehouseInventory(
        warehouseId: string,
    ): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/generalized-inventory',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @param organizationId
     * @param workspaceCode
     * @returns ApiResponseServiceWorkspaceView OK
     * @throws ApiError
     */
    public static serviceWorkspace(
        organizationId: string,
        workspaceCode: string,
    ): CancelablePromise<ApiResponseServiceWorkspaceView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/service-workspaces/{workspaceCode}',
            path: {
                'organizationId': organizationId,
                'workspaceCode': workspaceCode,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static organizationInventory(
        organizationId: string,
    ): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/generalized-inventory',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseOperationalSiteView OK
     * @throws ApiError
     */
    public static agencyOperationalSite(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseOperationalSiteView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static agencyInventory(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/generalized-inventory',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}
