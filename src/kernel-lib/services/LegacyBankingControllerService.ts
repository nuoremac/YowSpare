/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankAccountResponse } from '../models/ApiResponseBankAccountResponse';
import type { ApiResponseBankTransactionResponse } from '../models/ApiResponseBankTransactionResponse';
import type { ApiResponseListBankAccountResponse } from '../models/ApiResponseListBankAccountResponse';
import type { ApiResponseListBankTransactionResponse } from '../models/ApiResponseListBankTransactionResponse';
import type { RegisterBankAccountRequest } from '../models/RegisterBankAccountRequest';
import type { RegisterBankTransactionRequest } from '../models/RegisterBankTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyBankingControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static recordTransaction(
        requestBody: RegisterBankTransactionRequest,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/transactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListBankAccountResponse OK
     * @throws ApiError
     */
    public static listAccounts(
        organizationId?: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/accounts',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static createAccount(
        requestBody: RegisterBankAccountRequest,
    ): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param bankAccountId
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static getAccount2(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/accounts/{bankAccountId}',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param bankAccountId
     * @param limit
     * @returns ApiResponseListBankTransactionResponse OK
     * @throws ApiError
     */
    public static history(
        bankAccountId: string,
        limit: number = 50,
    ): CancelablePromise<ApiResponseListBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/accounts/{bankAccountId}/transactions',
            path: {
                'bankAccountId': bankAccountId,
            },
            query: {
                'limit': limit,
            },
        });
    }
}
