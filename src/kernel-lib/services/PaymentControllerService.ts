/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBoolean } from '../models/ApiResponseBoolean';
import type { ApiResponseListTransactionResponse } from '../models/ApiResponseListTransactionResponse';
import type { ApiResponseTransactionResponse } from '../models/ApiResponseTransactionResponse';
import type { ApiResponseWalletResponse } from '../models/ApiResponseWalletResponse';
import type { CreateWalletRequest } from '../models/CreateWalletRequest';
import type { TransactionRequest } from '../models/TransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PaymentControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseWalletResponse OK
     * @throws ApiError
     */
    public static createWallet1(
        requestBody?: CreateWalletRequest,
    ): CancelablePromise<ApiResponseWalletResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/payments/wallets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param walletId
     * @param requestBody
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static recharge(
        walletId: string,
        requestBody: TransactionRequest,
    ): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/payments/wallets/{walletId}/recharge',
            path: {
                'walletId': walletId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param walletId
     * @param requestBody
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static pay1(
        walletId: string,
        requestBody: TransactionRequest,
    ): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/payments/wallets/{walletId}/pay',
            path: {
                'walletId': walletId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param walletId
     * @returns ApiResponseWalletResponse OK
     * @throws ApiError
     */
    public static getWallet(
        walletId: string,
    ): CancelablePromise<ApiResponseWalletResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/payments/wallets/{walletId}',
            path: {
                'walletId': walletId,
            },
        });
    }
    /**
     * @param walletId
     * @returns ApiResponseListTransactionResponse OK
     * @throws ApiError
     */
    public static listTransactions1(
        walletId: string,
    ): CancelablePromise<ApiResponseListTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/payments/wallets/{walletId}/transactions',
            path: {
                'walletId': walletId,
            },
        });
    }
    /**
     * @param walletId
     * @param amount
     * @returns ApiResponseBoolean OK
     * @throws ApiError
     */
    public static canOperate(
        walletId: string,
        amount: number,
    ): CancelablePromise<ApiResponseBoolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/payments/wallets/{walletId}/can-operate',
            path: {
                'walletId': walletId,
            },
            query: {
                'amount': amount,
            },
        });
    }
    /**
     * @param ownerId
     * @returns ApiResponseWalletResponse OK
     * @throws ApiError
     */
    public static getWalletByOwner(
        ownerId: string,
    ): CancelablePromise<ApiResponseWalletResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/payments/wallets/owner/{ownerId}',
            path: {
                'ownerId': ownerId,
            },
        });
    }
}
