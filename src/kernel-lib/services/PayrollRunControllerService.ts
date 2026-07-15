/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPayrollEntryResponse } from '../models/ApiResponseListPayrollEntryResponse';
import type { ApiResponseListPayrollRunResponse } from '../models/ApiResponseListPayrollRunResponse';
import type { ApiResponseListPayslipLineResponse } from '../models/ApiResponseListPayslipLineResponse';
import type { ApiResponsePayrollRunResponse } from '../models/ApiResponsePayrollRunResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { RejectRunRequest } from '../models/RejectRunRequest';
import type { RunPayrollRequest } from '../models/RunPayrollRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayrollRunControllerService {
    /**
     * @param payrollRunId
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static validate(
        payrollRunId: string,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/runs/{payrollRunId}/validate',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param payrollRunId
     * @param requestBody
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static reject(
        payrollRunId: string,
        requestBody: RejectRunRequest,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/runs/{payrollRunId}/reject',
            path: {
                'payrollRunId': payrollRunId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param payrollRunId
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static initiatePayment(
        payrollRunId: string,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/runs/{payrollRunId}/initiate-payment',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param payrollRunId
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static close(
        payrollRunId: string,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/runs/{payrollRunId}/close',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param payrollRunId
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static approve(
        payrollRunId: string,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/runs/{payrollRunId}/approve',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListPayrollRunResponse OK
     * @throws ApiError
     */
    public static listRuns(
        organizationId: string,
    ): CancelablePromise<ApiResponseListPayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/runs',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static run(
        requestBody: RunPayrollRequest,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/runs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param payrollEntryId
     * @param status
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static paymentCallback(
        payrollEntryId: string,
        status: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/entries/{payrollEntryId}/payment-callback',
            path: {
                'payrollEntryId': payrollEntryId,
            },
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param payrollRunId
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static getRun(
        payrollRunId: string,
    ): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/runs/{payrollRunId}',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param payrollRunId
     * @returns ApiResponseListPayrollEntryResponse OK
     * @throws ApiError
     */
    public static getEntries(
        payrollRunId: string,
    ): CancelablePromise<ApiResponseListPayrollEntryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/runs/{payrollRunId}/entries',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @param payrollEntryId
     * @returns ApiResponseListPayslipLineResponse OK
     * @throws ApiError
     */
    public static getPayslip(
        payrollEntryId: string,
    ): CancelablePromise<ApiResponseListPayslipLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/entries/{payrollEntryId}/payslip',
            path: {
                'payrollEntryId': payrollEntryId,
            },
        });
    }
}
