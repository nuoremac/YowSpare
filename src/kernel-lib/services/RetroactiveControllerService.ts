/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListRetroactiveResponse } from '../models/ApiResponseListRetroactiveResponse';
import type { ApiResponseRetroactiveResponse } from '../models/ApiResponseRetroactiveResponse';
import type { CalculateRequest } from '../models/CalculateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RetroactiveControllerService {
    /**
     * @param id
     * @returns ApiResponseRetroactiveResponse OK
     * @throws ApiError
     */
    public static apply(
        id: string,
    ): CancelablePromise<ApiResponseRetroactiveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/retroactive/{id}/apply',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @returns ApiResponseListRetroactiveResponse OK
     * @throws ApiError
     */
    public static list11(
        employeeId?: string,
        organizationId?: string,
    ): CancelablePromise<ApiResponseListRetroactiveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/retroactive',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseRetroactiveResponse OK
     * @throws ApiError
     */
    public static calculate(
        requestBody: CalculateRequest,
    ): CancelablePromise<ApiResponseRetroactiveResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/retroactive',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseRetroactiveResponse OK
     * @throws ApiError
     */
    public static get10(
        id: string,
    ): CancelablePromise<ApiResponseRetroactiveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/retroactive/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseRetroactiveResponse OK
     * @throws ApiError
     */
    public static cancel2(
        id: string,
    ): CancelablePromise<ApiResponseRetroactiveResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/payroll/retroactive/{id}',
            path: {
                'id': id,
            },
        });
    }
}
