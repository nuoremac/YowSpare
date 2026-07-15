/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankTransactionResponse } from '../models/ApiResponseBankTransactionResponse';
import type { ApiResponseListBankTransactionResponse } from '../models/ApiResponseListBankTransactionResponse';
import type { ApiResponseReconciliationRunResult } from '../models/ApiResponseReconciliationRunResult';
import type { ManualReconcileBankTransactionRequest } from '../models/ManualReconcileBankTransactionRequest';
import type { ReasonRequest } from '../models/ReasonRequest';
import type { RegisterBankTransactionRequest } from '../models/RegisterBankTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankTransactionControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static register8(
        requestBody: RegisterBankTransactionRequest,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static validate3(
        id: string,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transactions/{id}/validate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static cancel(
        id: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transactions/{id}/cancel',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static manualReconcile(
        requestBody: ManualReconcileBankTransactionRequest,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliations/manual',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param bankAccountId
     * @returns ApiResponseReconciliationRunResult OK
     * @throws ApiError
     */
    public static autoReconcile(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseReconciliationRunResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliations/auto/{bankAccountId}',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static getById7(
        id: string,
    ): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/transactions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param bankAccountId
     * @param limit
     * @returns ApiResponseListBankTransactionResponse OK
     * @throws ApiError
     */
    public static listByBankAccount2(
        bankAccountId: string,
        limit: number = 50,
    ): CancelablePromise<ApiResponseListBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/{bankAccountId}/transactions',
            path: {
                'bankAccountId': bankAccountId,
            },
            query: {
                'limit': limit,
            },
        });
    }
}
