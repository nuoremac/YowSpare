/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCsvImportReport } from '../models/ApiResponseCsvImportReport';
import type { ApiResponseCsvTemplateResponse } from '../models/ApiResponseCsvTemplateResponse';
import type { ApiResponseDataSourceResponse } from '../models/ApiResponseDataSourceResponse';
import type { ApiResponseListPayrollEmployeeResponse } from '../models/ApiResponseListPayrollEmployeeResponse';
import type { ApiResponsePayrollEmployeeResponse } from '../models/ApiResponsePayrollEmployeeResponse';
import type { CsvImportRequest } from '../models/CsvImportRequest';
import type { DataSourceRequest } from '../models/DataSourceRequest';
import type { DeactivateRequest } from '../models/DeactivateRequest';
import type { UpsertPayrollEmployeeRequest } from '../models/UpsertPayrollEmployeeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayrollEmployeeControllerService {
    /**
     * @param payrollEmployeeId
     * @returns ApiResponsePayrollEmployeeResponse OK
     * @throws ApiError
     */
    public static get7(
        payrollEmployeeId: string,
    ): CancelablePromise<ApiResponsePayrollEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/employees/{payrollEmployeeId}',
            path: {
                'payrollEmployeeId': payrollEmployeeId,
            },
        });
    }
    /**
     * @param payrollEmployeeId
     * @param requestBody
     * @returns ApiResponsePayrollEmployeeResponse OK
     * @throws ApiError
     */
    public static update7(
        payrollEmployeeId: string,
        requestBody: UpsertPayrollEmployeeRequest,
    ): CancelablePromise<ApiResponsePayrollEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/employees/{payrollEmployeeId}',
            path: {
                'payrollEmployeeId': payrollEmployeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param payrollEmployeeId
     * @param requestBody
     * @returns ApiResponsePayrollEmployeeResponse OK
     * @throws ApiError
     */
    public static deactivate(
        payrollEmployeeId: string,
        requestBody?: DeactivateRequest,
    ): CancelablePromise<ApiResponsePayrollEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/employees/{payrollEmployeeId}/deactivate',
            path: {
                'payrollEmployeeId': payrollEmployeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseDataSourceResponse OK
     * @throws ApiError
     */
    public static getDataSource(
        organizationId: string,
    ): CancelablePromise<ApiResponseDataSourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/employees/data-source',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseDataSourceResponse OK
     * @throws ApiError
     */
    public static setDataSource(
        organizationId: string,
        requestBody: DataSourceRequest,
    ): CancelablePromise<ApiResponseDataSourceResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/employees/data-source',
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListPayrollEmployeeResponse OK
     * @throws ApiError
     */
    public static list16(
        organizationId: string,
    ): CancelablePromise<ApiResponseListPayrollEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/employees',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePayrollEmployeeResponse OK
     * @throws ApiError
     */
    public static create13(
        requestBody: UpsertPayrollEmployeeRequest,
    ): CancelablePromise<ApiResponsePayrollEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseCsvImportReport OK
     * @throws ApiError
     */
    public static importCsv(
        organizationId: string,
        requestBody: CsvImportRequest,
    ): CancelablePromise<ApiResponseCsvImportReport> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/employees/import',
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCsvTemplateResponse OK
     * @throws ApiError
     */
    public static template(): CancelablePromise<ApiResponseCsvTemplateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/employees/template',
        });
    }
}
