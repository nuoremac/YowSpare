/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ExchangeRateControllerService {
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteExchangeRate2(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/exchange-rates/{id}',
            path: {
                'id': id,
            },
        });
    }
}
