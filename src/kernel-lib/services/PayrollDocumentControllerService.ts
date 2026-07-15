/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDocumentResponse } from '../models/ApiResponseDocumentResponse';
import type { ApiResponseDocumentVerification } from '../models/ApiResponseDocumentVerification';
import type { ApiResponseListDocumentResponse } from '../models/ApiResponseListDocumentResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayrollDocumentControllerService {
    /**
     * @param employeeId
     * @param position
     * @returns ApiResponseDocumentResponse OK
     * @throws ApiError
     */
    public static workCertificate(
        employeeId: string,
        position?: string,
    ): CancelablePromise<ApiResponseDocumentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/documents/work-certificate',
            query: {
                'employeeId': employeeId,
                'position': position,
            },
        });
    }
    /**
     * @param entryId
     * @returns ApiResponseDocumentResponse OK
     * @throws ApiError
     */
    public static payslip(
        entryId: string,
    ): CancelablePromise<ApiResponseDocumentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/documents/payslip',
            query: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param settlementId
     * @returns ApiResponseDocumentResponse OK
     * @throws ApiError
     */
    public static finalSettlement(
        settlementId: string,
    ): CancelablePromise<ApiResponseDocumentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/documents/final-settlement',
            query: {
                'settlementId': settlementId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListDocumentResponse OK
     * @throws ApiError
     */
    public static list36(
        employeeId: string,
    ): CancelablePromise<ApiResponseListDocumentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/documents',
            query: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseDocumentResponse OK
     * @throws ApiError
     */
    public static get15(
        id: string,
    ): CancelablePromise<ApiResponseDocumentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/documents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseDocumentVerification OK
     * @throws ApiError
     */
    public static verify1(
        id: string,
    ): CancelablePromise<ApiResponseDocumentVerification> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/documents/{id}/verify',
            path: {
                'id': id,
            },
        });
    }
}
