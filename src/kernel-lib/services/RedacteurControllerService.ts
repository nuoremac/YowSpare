/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Redacteur } from '../models/Redacteur';
import type { RedacteurCreationRequest } from '../models/RedacteurCreationRequest';
import type { RedacteurRequestResponse } from '../models/RedacteurRequestResponse';
import type { RedacteurResponse } from '../models/RedacteurResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RedacteurControllerService {
    /**
     * @param userId
     * @param requestBody
     * @returns RedacteurRequestResponse Created
     * @throws ApiError
     */
    public static createRequest(
        userId: string,
        requestBody: RedacteurCreationRequest,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/redacteurs',
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static getRequestStatus(
        id: string,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/request/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param userId
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static getMyRequest(
        userId: string,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/me',
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param email
     * @returns boolean OK
     * @throws ApiError
     */
    public static checkRedacteurExists(
        email: string,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/exists-by-email',
            query: {
                'email': email,
            },
        });
    }
    /**
     * @param email
     * @returns Redacteur OK
     * @throws ApiError
     */
    public static getRedacteurByEmail(
        email: string,
    ): CancelablePromise<Redacteur> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/email',
            query: {
                'email': email,
            },
        });
    }
    /**
     * @param userId
     * @returns RedacteurResponse OK
     * @throws ApiError
     */
    public static getApprovedByUserId(
        userId: string,
    ): CancelablePromise<RedacteurResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/by-user/{userId}',
            path: {
                'userId': userId,
            },
        });
    }
}
