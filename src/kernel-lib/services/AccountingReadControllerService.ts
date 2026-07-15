/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListOpenAccountingItemResponse } from '../models/ApiResponseListOpenAccountingItemResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingReadControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListOpenAccountingItemResponse OK
     * @throws ApiError
     */
    public static listOpenReceivables(
        organizationId: string,
    ): CancelablePromise<ApiResponseListOpenAccountingItemResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/open-items/receivables',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListOpenAccountingItemResponse OK
     * @throws ApiError
     */
    public static listOpenPayables(
        organizationId: string,
    ): CancelablePromise<ApiResponseListOpenAccountingItemResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/open-items/payables',
            query: {
                'organizationId': organizationId,
            },
        });
    }
}
