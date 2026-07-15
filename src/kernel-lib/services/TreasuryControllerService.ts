/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBalanceResponse } from '../models/ApiResponseBalanceResponse';
import type { ApiResponseBankAccountResponse } from '../models/ApiResponseBankAccountResponse';
import type { ApiResponseInvoiceSettlementResponse } from '../models/ApiResponseInvoiceSettlementResponse';
import type { ApiResponseListBankAccountResponse } from '../models/ApiResponseListBankAccountResponse';
import type { ApiResponseListInvoiceSettlementResponse } from '../models/ApiResponseListInvoiceSettlementResponse';
import type { ApiResponseListReconciliationResponse } from '../models/ApiResponseListReconciliationResponse';
import type { ApiResponseReconciliationResponse } from '../models/ApiResponseReconciliationResponse';
import type { OpenReconciliationRequest } from '../models/OpenReconciliationRequest';
import type { RegisterBankAccountRequest } from '../models/RegisterBankAccountRequest';
import type { RegisterInvoiceSettlementRequest } from '../models/RegisterInvoiceSettlementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TreasuryControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts(
        organizationId: string,
    ): CancelablePromise<ApiResponseListBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static registerBankAccount(
        requestBody: RegisterBankAccountRequest,
    ): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param bankAccountId
     * @returns ApiResponseListReconciliationResponse OK
     * @throws ApiError
     */
    public static listReconciliations(
        organizationId: string,
        bankAccountId?: string,
    ): CancelablePromise<ApiResponseListReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/reconciliations',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static openReconciliation(
        requestBody: OpenReconciliationRequest,
    ): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/reconciliations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param reconciliationId
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static closeReconciliation(
        reconciliationId: string,
    ): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/reconciliations/{reconciliationId}/close',
            path: {
                'reconciliationId': reconciliationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param invoiceId
     * @returns ApiResponseListInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static listInvoiceSettlements(
        organizationId: string,
        invoiceId?: string,
    ): CancelablePromise<ApiResponseListInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/invoice-settlements',
            query: {
                'organizationId': organizationId,
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static registerInvoiceSettlement(
        requestBody: RegisterInvoiceSettlementRequest,
    ): CancelablePromise<ApiResponseInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/invoice-settlements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param bankAccountId
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static getBankAccount(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/{bankAccountId}',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param bankAccountId
     * @returns ApiResponseBalanceResponse OK
     * @throws ApiError
     */
    public static getBalance(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseBalanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/{bankAccountId}/balance',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param reconciliationId
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static getReconciliation(
        reconciliationId: string,
    ): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/reconciliations/{reconciliationId}',
            path: {
                'reconciliationId': reconciliationId,
            },
        });
    }
    /**
     * @param settlementId
     * @returns ApiResponseInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static getInvoiceSettlement(
        settlementId: string,
    ): CancelablePromise<ApiResponseInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/invoice-settlements/{settlementId}',
            path: {
                'settlementId': settlementId,
            },
        });
    }
}
