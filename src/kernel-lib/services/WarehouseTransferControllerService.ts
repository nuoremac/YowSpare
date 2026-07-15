/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListWarehouseTransferResponse } from '../models/ApiResponseListWarehouseTransferResponse';
import type { ApiResponseWarehouseTransferResponse } from '../models/ApiResponseWarehouseTransferResponse';
import type { CreateWarehouseTransferRequest } from '../models/CreateWarehouseTransferRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehouseTransferControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static list33(
        organizationId: string,
    ): CancelablePromise<ApiResponseListWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/transfers',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static create33(
        requestBody: CreateWarehouseTransferRequest,
    ): CancelablePromise<ApiResponseWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transfers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param transferId
     * @returns ApiResponseWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static complete(
        transferId: string,
    ): CancelablePromise<ApiResponseWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transfers/{transferId}/complete',
            path: {
                'transferId': transferId,
            },
        });
    }
}
