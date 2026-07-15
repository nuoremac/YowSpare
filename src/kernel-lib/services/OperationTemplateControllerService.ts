/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseJournalEntryResponse } from '../models/ApiResponseJournalEntryResponse';
import type { ApiResponseListOperationTemplateResponse } from '../models/ApiResponseListOperationTemplateResponse';
import type { ApiResponseOperationTemplateResponse } from '../models/ApiResponseOperationTemplateResponse';
import type { CreateOperationTemplateRequest } from '../models/CreateOperationTemplateRequest';
import type { GenerateEntryFromTemplateRequest } from '../models/GenerateEntryFromTemplateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationTemplateControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListOperationTemplateResponse OK
     * @throws ApiError
     */
    public static listTemplates1(
        organizationId: string,
    ): CancelablePromise<ApiResponseListOperationTemplateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/operation-templates',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOperationTemplateResponse OK
     * @throws ApiError
     */
    public static createTemplate(
        requestBody: CreateOperationTemplateRequest,
    ): CancelablePromise<ApiResponseOperationTemplateResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/operation-templates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param templateId
     * @param requestBody
     * @returns ApiResponseJournalEntryResponse OK
     * @throws ApiError
     */
    public static generateEntry(
        templateId: string,
        requestBody: GenerateEntryFromTemplateRequest,
    ): CancelablePromise<ApiResponseJournalEntryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/operation-templates/{templateId}/generate',
            path: {
                'templateId': templateId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param templateId
     * @returns ApiResponseOperationTemplateResponse OK
     * @throws ApiError
     */
    public static getTemplate(
        templateId: string,
    ): CancelablePromise<ApiResponseOperationTemplateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/operation-templates/{templateId}',
            path: {
                'templateId': templateId,
            },
        });
    }
}
