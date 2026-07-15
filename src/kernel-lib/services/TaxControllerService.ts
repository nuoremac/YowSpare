/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Tax } from '../models/Tax';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TaxControllerService {
    /**
     * @param id
     * @returns Tax OK
     * @throws ApiError
     */
    public static getTax2(
        id: string,
    ): CancelablePromise<Tax> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/taxes/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns Tax OK
     * @throws ApiError
     */
    public static updateTax2(
        id: string,
        requestBody: Tax,
    ): CancelablePromise<Tax> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/taxes/{id}',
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
    public static deleteTax2(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/taxes/{id}',
            path: {
                'id': id,
            },
        });
    }
}
