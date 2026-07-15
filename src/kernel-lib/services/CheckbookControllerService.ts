/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCheckbookResponse } from '../models/ApiResponseCheckbookResponse';
import type { ApiResponseCheckbookStats } from '../models/ApiResponseCheckbookStats';
import type { ApiResponseListCheckbookResponse } from '../models/ApiResponseListCheckbookResponse';
import type { RegisterCheckbookRequest } from '../models/RegisterCheckbookRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CheckbookControllerService {
    /**
     * @param bankAccountId
     * @returns ApiResponseListCheckbookResponse OK
     * @throws ApiError
     */
    public static listByBankAccount(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseListCheckbookResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/checkbooks',
            query: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCheckbookResponse OK
     * @throws ApiError
     */
    public static register11(
        requestBody: RegisterCheckbookRequest,
    ): CancelablePromise<ApiResponseCheckbookResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checkbooks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param checkbookId
     * @returns ApiResponseCheckbookResponse OK
     * @throws ApiError
     */
    public static close1(
        checkbookId: string,
    ): CancelablePromise<ApiResponseCheckbookResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checkbooks/{checkbookId}/close',
            path: {
                'checkbookId': checkbookId,
            },
        });
    }
    /**
     * @param checkbookId
     * @returns ApiResponseCheckbookResponse OK
     * @throws ApiError
     */
    public static getCheckbook(
        checkbookId: string,
    ): CancelablePromise<ApiResponseCheckbookResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/checkbooks/{checkbookId}',
            path: {
                'checkbookId': checkbookId,
            },
        });
    }
    /**
     * @param checkbookId
     * @returns ApiResponseCheckbookStats OK
     * @throws ApiError
     */
    public static stats(
        checkbookId: string,
    ): CancelablePromise<ApiResponseCheckbookStats> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/checkbooks/{checkbookId}/stats',
            path: {
                'checkbookId': checkbookId,
            },
        });
    }
}
