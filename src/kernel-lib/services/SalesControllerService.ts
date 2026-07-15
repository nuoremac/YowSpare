/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListSalesOrderResponse } from '../models/ApiResponseListSalesOrderResponse';
import type { ApiResponseSalesOrderResponse } from '../models/ApiResponseSalesOrderResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateSalesOrderRequest } from '../models/CreateSalesOrderRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SalesControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListSalesOrderResponse OK
     * @throws ApiError
     */
    public static listOrders(
        organizationId: string,
    ): CancelablePromise<ApiResponseListSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales/orders',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseSalesOrderResponse OK
     * @throws ApiError
     */
    public static createOrder(
        requestBody: CreateSalesOrderRequest,
    ): CancelablePromise<ApiResponseSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales/orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param orderId
     * @returns ApiResponseSalesOrderResponse OK
     * @throws ApiError
     */
    public static confirmOrder(
        orderId: string,
    ): CancelablePromise<ApiResponseSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales/orders/{orderId}/confirm',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @param orderId
     * @returns ApiResponseSalesOrderResponse OK
     * @throws ApiError
     */
    public static cancelOrder(
        orderId: string,
    ): CancelablePromise<ApiResponseSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales/orders/{orderId}/cancel',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @param orderId
     * @returns ApiResponseSalesOrderResponse OK
     * @throws ApiError
     */
    public static getOrder(
        orderId: string,
    ): CancelablePromise<ApiResponseSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales/orders/{orderId}',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @param orderId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteOrder(
        orderId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/sales/orders/{orderId}',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @param orderId
     * @param requestBody
     * @returns ApiResponseSalesOrderResponse OK
     * @throws ApiError
     */
    public static updateOrder(
        orderId: string,
        requestBody: CreateSalesOrderRequest,
    ): CancelablePromise<ApiResponseSalesOrderResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales/orders/{orderId}',
            path: {
                'orderId': orderId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
