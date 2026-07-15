/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankCategoryResponse } from '../models/ApiResponseBankCategoryResponse';
import type { ApiResponseListBankCategoryResponse } from '../models/ApiResponseListBankCategoryResponse';
import type { BankCategoryRequest } from '../models/BankCategoryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankCategoryControllerService {
    /**
     * @param id
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static deactivate3(
        id: string,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-categories/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static deactivate4(
        id: string,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/bank-categories/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListBankCategoryResponse OK
     * @throws ApiError
     */
    public static listBankCategories(): CancelablePromise<ApiResponseListBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-categories',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static register6(
        requestBody: BankCategoryRequest,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-categories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListBankCategoryResponse OK
     * @throws ApiError
     */
    public static listBankCategories1(): CancelablePromise<ApiResponseListBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/bank-categories',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static register7(
        requestBody: BankCategoryRequest,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/bank-categories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static getBankCategory(
        id: string,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-categories/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankCategoryResponse OK
     * @throws ApiError
     */
    public static getBankCategory1(
        id: string,
    ): CancelablePromise<ApiResponseBankCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/bank-categories/{id}',
            path: {
                'id': id,
            },
        });
    }
}
