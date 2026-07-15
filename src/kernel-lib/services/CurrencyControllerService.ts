/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Currency } from '../models/Currency';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CurrencyControllerService {
    /**
     * @param id
     * @returns Currency OK
     * @throws ApiError
     */
    public static getCurrency2(
        id: string,
    ): CancelablePromise<Currency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/currencies/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns Currency OK
     * @throws ApiError
     */
    public static updateCurrency2(
        id: string,
        requestBody: Currency,
    ): CancelablePromise<Currency> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/currencies/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCurrency2(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/currencies/{id}',
            path: {
                'id': id,
            },
        });
    }
}
