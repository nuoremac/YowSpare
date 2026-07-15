/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAccountSubTypeResponse } from '../models/ApiResponseAccountSubTypeResponse';
import type { ApiResponseAccountTypeResponse } from '../models/ApiResponseAccountTypeResponse';
import type { ApiResponseListAccountSubTypeResponse } from '../models/ApiResponseListAccountSubTypeResponse';
import type { ApiResponseListAccountTypeResponse } from '../models/ApiResponseListAccountTypeResponse';
import type { RegisterAccountSubTypeRequest } from '../models/RegisterAccountSubTypeRequest';
import type { RegisterAccountTypeRequest } from '../models/RegisterAccountTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountTypeControllerService {
    /**
     * @returns ApiResponseListAccountTypeResponse OK
     * @throws ApiError
     */
    public static listAccountTypes(): CancelablePromise<ApiResponseListAccountTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-types',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAccountTypeResponse OK
     * @throws ApiError
     */
    public static register13(
        requestBody: RegisterAccountTypeRequest,
    ): CancelablePromise<ApiResponseAccountTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/account-types',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseAccountTypeResponse OK
     * @throws ApiError
     */
    public static deactivate6(
        id: string,
    ): CancelablePromise<ApiResponseAccountTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/account-types/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param accountTypeId
     * @returns ApiResponseListAccountSubTypeResponse OK
     * @throws ApiError
     */
    public static listSubTypes(
        accountTypeId: string,
    ): CancelablePromise<ApiResponseListAccountSubTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-types/sub-types',
            query: {
                'accountTypeId': accountTypeId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAccountSubTypeResponse OK
     * @throws ApiError
     */
    public static registerSubType(
        requestBody: RegisterAccountSubTypeRequest,
    ): CancelablePromise<ApiResponseAccountSubTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/account-types/sub-types',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseAccountTypeResponse OK
     * @throws ApiError
     */
    public static getAccountType(
        id: string,
    ): CancelablePromise<ApiResponseAccountTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param accountTypeId
     * @returns ApiResponseListAccountSubTypeResponse OK
     * @throws ApiError
     */
    public static listSubTypesByPath(
        accountTypeId: string,
    ): CancelablePromise<ApiResponseListAccountSubTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-types/{accountTypeId}/sub-types',
            path: {
                'accountTypeId': accountTypeId,
            },
        });
    }
}
