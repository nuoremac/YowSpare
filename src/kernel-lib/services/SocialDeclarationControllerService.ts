/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListSocialDeclarationResponse } from '../models/ApiResponseListSocialDeclarationResponse';
import type { ApiResponseSocialDeclarationResponse } from '../models/ApiResponseSocialDeclarationResponse';
import type { CreateSocialDeclarationRequest } from '../models/CreateSocialDeclarationRequest';
import type { GenerateRequest } from '../models/GenerateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SocialDeclarationControllerService {
    /**
     * @param id
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static submit(
        id: string,
    ): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/submit',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static generate(
        id: string,
        requestBody: GenerateRequest,
    ): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/generate',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static acknowledge(
        id: string,
    ): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/acknowledge',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param orgId
     * @returns ApiResponseListSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static list18(
        orgId: string,
    ): CancelablePromise<ApiResponseListSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/declarations',
            query: {
                'orgId': orgId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static create17(
        requestBody: CreateSocialDeclarationRequest,
    ): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/declarations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static get17(
        id: string,
    ): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/declarations/{id}',
            path: {
                'id': id,
            },
        });
    }
}
