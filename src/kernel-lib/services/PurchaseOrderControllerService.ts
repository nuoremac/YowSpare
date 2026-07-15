/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPurchaseOrderResponse } from '../models/ApiResponseListPurchaseOrderResponse';
import type { ApiResponsePurchaseOrderResponse } from '../models/ApiResponsePurchaseOrderResponse';
import type { CreateRequest } from '../models/CreateRequest';
import type { UpdateStatusRequest } from '../models/UpdateStatusRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PurchaseOrderControllerService {
    /**
     * @returns ApiResponseListPurchaseOrderResponse OK
     * @throws ApiError
     */
    public static list25(): CancelablePromise<ApiResponseListPurchaseOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/purchase-orders',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePurchaseOrderResponse OK
     * @throws ApiError
     */
    public static create23(
        requestBody: CreateRequest,
    ): CancelablePromise<ApiResponsePurchaseOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/purchase-orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponsePurchaseOrderResponse OK
     * @throws ApiError
     */
    public static updateStatus(
        id: string,
        requestBody: UpdateStatusRequest,
    ): CancelablePromise<ApiResponsePurchaseOrderResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/spare/purchase-orders/{id}/status',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponsePurchaseOrderResponse OK
     * @throws ApiError
     */
    public static get20(
        id: string,
    ): CancelablePromise<ApiResponsePurchaseOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/purchase-orders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static delete16(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/spare/purchase-orders/{id}',
            path: {
                'id': id,
            },
        });
    }
}
