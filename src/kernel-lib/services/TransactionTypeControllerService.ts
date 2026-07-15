/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListTransactionTypeResponse } from '../models/ApiResponseListTransactionTypeResponse';
import type { ApiResponseTransactionTypeResponse } from '../models/ApiResponseTransactionTypeResponse';
import type { RegisterTransactionTypeRequest } from '../models/RegisterTransactionTypeRequest';
import type { UpdateTransactionTypeRequest } from '../models/UpdateTransactionTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TransactionTypeControllerService {
    /**
     * @param id
     * @returns ApiResponseTransactionTypeResponse OK
     * @throws ApiError
     */
    public static getTransactionType(
        id: string,
    ): CancelablePromise<ApiResponseTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/transaction-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseTransactionTypeResponse OK
     * @throws ApiError
     */
    public static update10(
        id: string,
        requestBody: UpdateTransactionTypeRequest,
    ): CancelablePromise<ApiResponseTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/treasury/transaction-types/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListTransactionTypeResponse OK
     * @throws ApiError
     */
    public static listTransactionTypes(): CancelablePromise<ApiResponseListTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/transaction-types',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTransactionTypeResponse OK
     * @throws ApiError
     */
    public static register9(
        requestBody: RegisterTransactionTypeRequest,
    ): CancelablePromise<ApiResponseTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transaction-types',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseTransactionTypeResponse OK
     * @throws ApiError
     */
    public static deactivate5(
        id: string,
    ): CancelablePromise<ApiResponseTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transaction-types/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseTransactionTypeResponse OK
     * @throws ApiError
     */
    public static activate3(
        id: string,
    ): CancelablePromise<ApiResponseTransactionTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transaction-types/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
}
