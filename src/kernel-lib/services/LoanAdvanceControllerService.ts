/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListLoanAdvanceResponse } from '../models/ApiResponseListLoanAdvanceResponse';
import type { ApiResponseListLoanRepaymentResponse } from '../models/ApiResponseListLoanRepaymentResponse';
import type { ApiResponseLoanAdvanceResponse } from '../models/ApiResponseLoanAdvanceResponse';
import type { MyLoanRequest } from '../models/MyLoanRequest';
import type { RejectLoanRequest } from '../models/RejectLoanRequest';
import type { RequestLoanAdvanceRequest } from '../models/RequestLoanAdvanceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LoanAdvanceControllerService {
    /**
     * @param loanAdvanceId
     * @param requestBody
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static rejectLoanAdvance(
        loanAdvanceId: string,
        requestBody: RejectLoanRequest,
    ): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}/reject',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param loanAdvanceId
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static approveLoanAdvance(
        loanAdvanceId: string,
    ): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}/approve',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @returns ApiResponseListLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static listAll(): CancelablePromise<ApiResponseListLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static requestLoanAdvance(
        requestBody: RequestLoanAdvanceRequest,
    ): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/loan-advances',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static getMyLoans(): CancelablePromise<ApiResponseListLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/mine',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static requestMyLoan(
        requestBody: MyLoanRequest,
    ): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/loan-advances/mine',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param loanAdvanceId
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static getLoanAdvance(
        loanAdvanceId: string,
    ): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @param loanAdvanceId
     * @returns ApiResponseListLoanRepaymentResponse OK
     * @throws ApiError
     */
    public static getRepayments(
        loanAdvanceId: string,
    ): CancelablePromise<ApiResponseListLoanRepaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}/repayments',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @param loanAdvanceId
     * @returns ApiResponseListLoanRepaymentResponse OK
     * @throws ApiError
     */
    public static getMyRepayments(
        loanAdvanceId: string,
    ): CancelablePromise<ApiResponseListLoanRepaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/mine/{loanAdvanceId}/repayments',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static listByEmployee3(
        employeeId: string,
    ): CancelablePromise<ApiResponseListLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}
