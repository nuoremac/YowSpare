/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankStatementResponse } from '../models/ApiResponseBankStatementResponse';
import type { ApiResponseListBankStatementResponse } from '../models/ApiResponseListBankStatementResponse';
import type { ApiResponseListStatementLineResponse } from '../models/ApiResponseListStatementLineResponse';
import type { ApiResponseStatementUploadResponse } from '../models/ApiResponseStatementUploadResponse';
import type { ImportStatementLinesRequest } from '../models/ImportStatementLinesRequest';
import type { RegisterBankStatementRequest } from '../models/RegisterBankStatementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankStatementControllerService {
    /**
     * @param statementId
     * @returns ApiResponseListStatementLineResponse OK
     * @throws ApiError
     */
    public static listLines(
        statementId: string,
    ): CancelablePromise<ApiResponseListStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/statements/{statementId}/lines',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @param requestBody
     * @returns ApiResponseListStatementLineResponse OK
     * @throws ApiError
     */
    public static importLines(
        statementId: string,
        requestBody: ImportStatementLinesRequest,
    ): CancelablePromise<ApiResponseListStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements/{statementId}/lines',
            path: {
                'statementId': statementId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseListStatementLineResponse OK
     * @throws ApiError
     */
    public static listLines1(
        statementId: string,
    ): CancelablePromise<ApiResponseListStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/statements/{statementId}/lines',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @param requestBody
     * @returns ApiResponseListStatementLineResponse OK
     * @throws ApiError
     */
    public static importLines1(
        statementId: string,
        requestBody: ImportStatementLinesRequest,
    ): CancelablePromise<ApiResponseListStatementLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements/{statementId}/lines',
            path: {
                'statementId': statementId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static closeStatement(
        statementId: string,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements/{statementId}/close',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static closeStatement1(
        statementId: string,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements/{statementId}/close',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param formData
     * @returns ApiResponseStatementUploadResponse OK
     * @throws ApiError
     */
    public static uploadCsv(
        formData?: {
            file: Blob;
            bankAccountId: string;
            openingBalance?: string;
        },
    ): CancelablePromise<ApiResponseStatementUploadResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements/upload',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param formData
     * @returns ApiResponseStatementUploadResponse OK
     * @throws ApiError
     */
    public static uploadCsv1(
        formData?: {
            file: Blob;
            bankAccountId: string;
            openingBalance?: string;
        },
    ): CancelablePromise<ApiResponseStatementUploadResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements/upload',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register(
        requestBody: RegisterBankStatementRequest,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register1(
        requestBody: RegisterBankStatementRequest,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param bankAccountId
     * @returns ApiResponseListBankStatementResponse OK
     * @throws ApiError
     */
    public static listStatements(
        organizationId: string,
        bankAccountId?: string,
    ): CancelablePromise<ApiResponseListBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/statements',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register2(
        requestBody: RegisterBankStatementRequest,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param bankAccountId
     * @returns ApiResponseListBankStatementResponse OK
     * @throws ApiError
     */
    public static listStatements1(
        organizationId: string,
        bankAccountId?: string,
    ): CancelablePromise<ApiResponseListBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/statements',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register3(
        requestBody: RegisterBankStatementRequest,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static getStatement(
        statementId: string,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/statements/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static getStatement1(
        statementId: string,
    ): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/statements/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
}
