/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPayVariableResponse } from '../models/ApiResponseListPayVariableResponse';
import type { ApiResponsePayVariableResponse } from '../models/ApiResponsePayVariableResponse';
import type { CapturePayVariableRequest } from '../models/CapturePayVariableRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayVariableControllerService {
    /**
     * @param organizationId
     * @param period
     * @returns ApiResponseListPayVariableResponse OK
     * @throws ApiError
     */
    public static list9(
        organizationId: string,
        period: string,
    ): CancelablePromise<ApiResponseListPayVariableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/variables',
            query: {
                'organizationId': organizationId,
                'period': period,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePayVariableResponse OK
     * @throws ApiError
     */
    public static capture(
        requestBody: CapturePayVariableRequest,
    ): CancelablePromise<ApiResponsePayVariableResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/variables',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param period
     * @returns ApiResponsePayVariableResponse OK
     * @throws ApiError
     */
    public static get8(
        employeeId: string,
        period: string,
    ): CancelablePromise<ApiResponsePayVariableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/variables/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
            query: {
                'period': period,
            },
        });
    }
}
