/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPayElementResponse } from '../models/ApiResponseListPayElementResponse';
import type { ApiResponsePayElementResponse } from '../models/ApiResponsePayElementResponse';
import type { CreatePayElementRequest } from '../models/CreatePayElementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayElementAdminControllerService {
    /**
     * @param id
     * @returns ApiResponsePayElementResponse OK
     * @throws ApiError
     */
    public static activate1(
        id: string,
    ): CancelablePromise<ApiResponsePayElementResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/pay-elements/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param countryCode
     * @returns ApiResponseListPayElementResponse OK
     * @throws ApiError
     */
    public static list12(
        countryCode: string,
    ): CancelablePromise<ApiResponseListPayElementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/pay-elements',
            query: {
                'countryCode': countryCode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePayElementResponse OK
     * @throws ApiError
     */
    public static create10(
        requestBody: CreatePayElementRequest,
    ): CancelablePromise<ApiResponsePayElementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/pay-elements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponsePayElementResponse OK
     * @throws ApiError
     */
    public static get11(
        id: string,
    ): CancelablePromise<ApiResponsePayElementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/pay-elements/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponsePayElementResponse OK
     * @throws ApiError
     */
    public static deactivate13(
        id: string,
    ): CancelablePromise<ApiResponsePayElementResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/payroll/pay-elements/{id}',
            path: {
                'id': id,
            },
        });
    }
}
