/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDeclarationResponse } from '../models/ApiResponseDeclarationResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DeclarationControllerService {
    /**
     * @param type
     * @param runId
     * @returns ApiResponseDeclarationResponse OK
     * @throws ApiError
     */
    public static generate1(
        type: string,
        runId: string,
    ): CancelablePromise<ApiResponseDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/declarations',
            query: {
                'type': type,
                'runId': runId,
            },
        });
    }
    /**
     * @param type
     * @param runId
     * @returns string OK
     * @throws ApiError
     */
    public static generateCsv(
        type: string,
        runId: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/declarations/csv',
            query: {
                'type': type,
                'runId': runId,
            },
        });
    }
}
