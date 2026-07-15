/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListLookupTableResponse } from '../models/ApiResponseListLookupTableResponse';
import type { ApiResponseLookupTableResponse } from '../models/ApiResponseLookupTableResponse';
import type { CreateLookupTableRequest } from '../models/CreateLookupTableRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LookupTableAdminControllerService {
    /**
     * @param id
     * @returns ApiResponseLookupTableResponse OK
     * @throws ApiError
     */
    public static activate2(
        id: string,
    ): CancelablePromise<ApiResponseLookupTableResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/lookup-tables/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param countryCode
     * @returns ApiResponseListLookupTableResponse OK
     * @throws ApiError
     */
    public static list13(
        countryCode: string,
    ): CancelablePromise<ApiResponseListLookupTableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/lookup-tables',
            query: {
                'countryCode': countryCode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseLookupTableResponse OK
     * @throws ApiError
     */
    public static create11(
        requestBody: CreateLookupTableRequest,
    ): CancelablePromise<ApiResponseLookupTableResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/lookup-tables',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseLookupTableResponse OK
     * @throws ApiError
     */
    public static get12(
        id: string,
    ): CancelablePromise<ApiResponseLookupTableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/lookup-tables/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseLookupTableResponse OK
     * @throws ApiError
     */
    public static deactivate14(
        id: string,
    ): CancelablePromise<ApiResponseLookupTableResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/payroll/lookup-tables/{id}',
            path: {
                'id': id,
            },
        });
    }
}
