/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgedBalance } from '../models/AgedBalance';
import type { BalanceSheet } from '../models/BalanceSheet';
import type { CashFlowStatement } from '../models/CashFlowStatement';
import type { GeneralLedger } from '../models/GeneralLedger';
import type { IncomeStatement } from '../models/IncomeStatement';
import type { TrialBalance } from '../models/TrialBalance';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingReportControllerService {
    /**
     * @param from
     * @param to
     * @returns TrialBalance OK
     * @throws ApiError
     */
    public static trialBalance(
        from: string,
        to: string,
    ): CancelablePromise<TrialBalance> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/trial-balance',
            query: {
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @param from
     * @param to
     * @returns IncomeStatement OK
     * @throws ApiError
     */
    public static incomeStatement(
        from: string,
        to: string,
    ): CancelablePromise<IncomeStatement> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/income-statement',
            query: {
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @param from
     * @param to
     * @returns GeneralLedger OK
     * @throws ApiError
     */
    public static generalLedger(
        from: string,
        to: string,
    ): CancelablePromise<GeneralLedger> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/general-ledger',
            query: {
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @param from
     * @param to
     * @returns CashFlowStatement OK
     * @throws ApiError
     */
    public static cashFlow(
        from: string,
        to: string,
    ): CancelablePromise<CashFlowStatement> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/cash-flow',
            query: {
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @param from
     * @param to
     * @returns BalanceSheet OK
     * @throws ApiError
     */
    public static balanceSheet(
        from: string,
        to: string,
    ): CancelablePromise<BalanceSheet> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/balance-sheet',
            query: {
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @param referenceDate
     * @returns AgedBalance OK
     * @throws ApiError
     */
    public static agedBalance(
        referenceDate?: string,
    ): CancelablePromise<AgedBalance> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/aged-balance',
            query: {
                'referenceDate': referenceDate,
            },
        });
    }
}
