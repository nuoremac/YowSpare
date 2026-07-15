/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListTaxBracketTableResponse } from '../models/ApiResponseListTaxBracketTableResponse';
import type { ApiResponseTaxBracketTableResponse } from '../models/ApiResponseTaxBracketTableResponse';
import type { CreateTaxBracketTableRequest } from '../models/CreateTaxBracketTableRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TaxBracketAdminControllerService {
    /**
     * @param id
     * @returns ApiResponseTaxBracketTableResponse OK
     * @throws ApiError
     */
    public static activate(
        id: string,
    ): CancelablePromise<ApiResponseTaxBracketTableResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/tax-brackets/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param countryCode
     * @returns ApiResponseListTaxBracketTableResponse OK
     * @throws ApiError
     */
    public static list10(
        countryCode: string,
    ): CancelablePromise<ApiResponseListTaxBracketTableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/tax-brackets',
            query: {
                'countryCode': countryCode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTaxBracketTableResponse OK
     * @throws ApiError
     */
    public static create9(
        requestBody: CreateTaxBracketTableRequest,
    ): CancelablePromise<ApiResponseTaxBracketTableResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/tax-brackets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseTaxBracketTableResponse OK
     * @throws ApiError
     */
    public static get9(
        id: string,
    ): CancelablePromise<ApiResponseTaxBracketTableResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/tax-brackets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseTaxBracketTableResponse OK
     * @throws ApiError
     */
    public static deactivate12(
        id: string,
    ): CancelablePromise<ApiResponseTaxBracketTableResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/payroll/tax-brackets/{id}',
            path: {
                'id': id,
            },
        });
    }
}
