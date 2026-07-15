/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankResponse } from '../models/ApiResponseBankResponse';
import type { ApiResponseListBankResponse } from '../models/ApiResponseListBankResponse';
import type { RegisterBankRequest } from '../models/RegisterBankRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankControllerService {
    /**
     * @param id
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static deactivate1(
        id: string,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/banks/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static deactivate2(
        id: string,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/banks/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param activeOnly
     * @returns ApiResponseListBankResponse OK
     * @throws ApiError
     */
    public static listBanks(
        activeOnly: boolean = false,
    ): CancelablePromise<ApiResponseListBankResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/banks',
            query: {
                'activeOnly': activeOnly,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static register4(
        requestBody: RegisterBankRequest,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/banks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param activeOnly
     * @returns ApiResponseListBankResponse OK
     * @throws ApiError
     */
    public static listBanks1(
        activeOnly: boolean = false,
    ): CancelablePromise<ApiResponseListBankResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/banks',
            query: {
                'activeOnly': activeOnly,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static register5(
        requestBody: RegisterBankRequest,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/banks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static getBank1(
        id: string,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankResponse OK
     * @throws ApiError
     */
    public static getBank2(
        id: string,
    ): CancelablePromise<ApiResponseBankResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
}
