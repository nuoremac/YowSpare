/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListReceiptResponse } from '../models/ApiResponseListReceiptResponse';
import type { ApiResponseReceiptResponse } from '../models/ApiResponseReceiptResponse';
import type { CreateRequest } from '../models/CreateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReceiptControllerService {
    /**
     * @param poId
     * @returns ApiResponseListReceiptResponse OK
     * @throws ApiError
     */
    public static list24(
        poId?: string,
    ): CancelablePromise<ApiResponseListReceiptResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/receipts',
            query: {
                'poId': poId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReceiptResponse OK
     * @throws ApiError
     */
    public static create22(
        requestBody: CreateRequest,
    ): CancelablePromise<ApiResponseReceiptResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/receipts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseReceiptResponse OK
     * @throws ApiError
     */
    public static postToStock(
        id: string,
    ): CancelablePromise<ApiResponseReceiptResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/spare/receipts/{id}/post-to-stock',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseReceiptResponse OK
     * @throws ApiError
     */
    public static get19(
        id: string,
    ): CancelablePromise<ApiResponseReceiptResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/receipts/{id}',
            path: {
                'id': id,
            },
        });
    }
}
