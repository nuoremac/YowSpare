/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseStatementLineResponse } from '../models/ApiResponseStatementLineResponse';
import type { ReasonRequest } from '../models/ReasonRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class StatementLineControllerService {
    /**
     * @param lineId
     * @param requestBody
     * @returns ApiResponseStatementLineResponse OK
     * @throws ApiError
     */
    public static ignore(
        lineId: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statement-lines/{lineId}/ignore',
            path: {
                'lineId': lineId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param lineId
     * @param requestBody
     * @returns ApiResponseStatementLineResponse OK
     * @throws ApiError
     */
    public static ignore1(
        lineId: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statement-lines/{lineId}/ignore',
            path: {
                'lineId': lineId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
