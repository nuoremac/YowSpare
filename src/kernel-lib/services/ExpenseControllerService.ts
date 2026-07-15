/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddExpenseLineRequest } from '../models/AddExpenseLineRequest';
import type { ApiResponseExpenseLineResponse } from '../models/ApiResponseExpenseLineResponse';
import type { ApiResponseExpenseReportResponse } from '../models/ApiResponseExpenseReportResponse';
import type { ApiResponseListExpenseLineResponse } from '../models/ApiResponseListExpenseLineResponse';
import type { ApiResponseListExpenseReportResponse } from '../models/ApiResponseListExpenseReportResponse';
import type { CreateExpenseReportRequest } from '../models/CreateExpenseReportRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ExpenseControllerService {
    /**
     * @param id
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static submitExpenseReport(
        id: string,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/submit',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static rejectExpenseReport(
        id: string,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static reimburseExpenseReport(
        id: string,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/reimburse',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static approveExpenseReport(
        id: string,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @param missionOrderId
     * @param status
     * @returns ApiResponseListExpenseReportResponse OK
     * @throws ApiError
     */
    public static listExpenseReports(
        employeeId?: string,
        organizationId?: string,
        missionOrderId?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
                'missionOrderId': missionOrderId,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static createExpenseReport(
        requestBody: CreateExpenseReportRequest,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/expenses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseListExpenseLineResponse OK
     * @throws ApiError
     */
    public static listExpenseLines(
        id: string,
    ): CancelablePromise<ApiResponseListExpenseLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses/{id}/lines',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseExpenseLineResponse OK
     * @throws ApiError
     */
    public static addExpenseLine(
        id: string,
        requestBody: AddExpenseLineRequest,
    ): CancelablePromise<ApiResponseExpenseLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/expenses/{id}/lines',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static getExpenseReport(
        id: string,
    ): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses/{id}',
            path: {
                'id': id,
            },
        });
    }
}
