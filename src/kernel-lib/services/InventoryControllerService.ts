/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListStockMovementResponse } from '../models/ApiResponseListStockMovementResponse';
import type { ApiResponseStockBalanceResponse } from '../models/ApiResponseStockBalanceResponse';
import type { ApiResponseStockMovementResponse } from '../models/ApiResponseStockMovementResponse';
import type { RecordStockMovementRequest } from '../models/RecordStockMovementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class InventoryControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @param productId
     * @returns ApiResponseListStockMovementResponse OK
     * @throws ApiError
     */
    public static listMovements(
        organizationId: string,
        agencyId: string,
        productId: string,
    ): CancelablePromise<ApiResponseListStockMovementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/movements',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
                'productId': productId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseStockMovementResponse OK
     * @throws ApiError
     */
    public static recordMovement(
        requestBody: RecordStockMovementRequest,
    ): CancelablePromise<ApiResponseStockMovementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/movements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param movementId
     * @returns ApiResponseStockMovementResponse OK
     * @throws ApiError
     */
    public static validateMovement(
        movementId: string,
    ): CancelablePromise<ApiResponseStockMovementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/movements/{movementId}/validate',
            path: {
                'movementId': movementId,
            },
        });
    }
    /**
     * @param movementId
     * @returns ApiResponseStockMovementResponse OK
     * @throws ApiError
     */
    public static getMovement(
        movementId: string,
    ): CancelablePromise<ApiResponseStockMovementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/movements/{movementId}',
            path: {
                'movementId': movementId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @param productId
     * @returns ApiResponseStockBalanceResponse OK
     * @throws ApiError
     */
    public static getBalance1(
        organizationId: string,
        agencyId: string,
        productId: string,
    ): CancelablePromise<ApiResponseStockBalanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/movements/balance',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
                'productId': productId,
            },
        });
    }
}
