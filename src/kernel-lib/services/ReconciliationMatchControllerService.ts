/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAutoMatchResult } from '../models/ApiResponseAutoMatchResult';
import type { ApiResponseListReconciliationSuggestionResponse } from '../models/ApiResponseListReconciliationSuggestionResponse';
import type { ApiResponseReconciliationMatchResponse } from '../models/ApiResponseReconciliationMatchResponse';
import type { ApiResponseReconciliationSummary } from '../models/ApiResponseReconciliationSummary';
import type { ManualMatchRequest } from '../models/ManualMatchRequest';
import type { MatchWithNewTransactionRequest } from '../models/MatchWithNewTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReconciliationMatchControllerService {
    /**
     * @param matchId
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static unmatch(
        matchId: string,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliation/unmatch/{matchId}',
            path: {
                'matchId': matchId,
            },
        });
    }
    /**
     * @param matchId
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static unmatch1(
        matchId: string,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/unmatch/{matchId}',
            path: {
                'matchId': matchId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static matchWithNew(
        requestBody: MatchWithNewTransactionRequest,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliation/match-with-new',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static matchWithNew1(
        requestBody: MatchWithNewTransactionRequest,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/match-with-new',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static manualMatch(
        requestBody: ManualMatchRequest,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliation/manual-match',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReconciliationMatchResponse OK
     * @throws ApiError
     */
    public static manualMatch1(
        requestBody: ManualMatchRequest,
    ): CancelablePromise<ApiResponseReconciliationMatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/manual-match',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseAutoMatchResult OK
     * @throws ApiError
     */
    public static autoMatch(
        statementId: string,
    ): CancelablePromise<ApiResponseAutoMatchResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliation/auto-match',
            query: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseAutoMatchResult OK
     * @throws ApiError
     */
    public static autoMatch1(
        statementId: string,
    ): CancelablePromise<ApiResponseAutoMatchResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/auto-match',
            query: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseReconciliationSummary OK
     * @throws ApiError
     */
    public static summary(
        statementId: string,
    ): CancelablePromise<ApiResponseReconciliationSummary> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/reconciliation/summary',
            query: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseReconciliationSummary OK
     * @throws ApiError
     */
    public static summary1(
        statementId: string,
    ): CancelablePromise<ApiResponseReconciliationSummary> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/reconciliation/summary',
            query: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementLineId
     * @returns ApiResponseListReconciliationSuggestionResponse OK
     * @throws ApiError
     */
    public static suggestions(
        statementLineId: string,
    ): CancelablePromise<ApiResponseListReconciliationSuggestionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/reconciliation/suggestions',
            query: {
                'statementLineId': statementLineId,
            },
        });
    }
    /**
     * @param statementLineId
     * @returns ApiResponseListReconciliationSuggestionResponse OK
     * @throws ApiError
     */
    public static suggestions1(
        statementLineId: string,
    ): CancelablePromise<ApiResponseListReconciliationSuggestionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/reconciliation/suggestions',
            query: {
                'statementLineId': statementLineId,
            },
        });
    }
}
