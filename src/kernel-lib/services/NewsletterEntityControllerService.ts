/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { NewsletterCreateRequest } from '../models/NewsletterCreateRequest';
import type { NewsletterResponse } from '../models/NewsletterResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NewsletterEntityControllerService {
    /**
     * @param id
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static getById(
        id: string,
    ): CancelablePromise<NewsletterResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/newsletters/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param userId
     * @param requestBody
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static update8(
        id: string,
        userId: string,
        requestBody: NewsletterCreateRequest,
    ): CancelablePromise<NewsletterResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/newsletter/newsletters/{id}',
            path: {
                'id': id,
            },
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param userId
     * @param requestBody
     * @returns NewsletterResponse Created
     * @throws ApiError
     */
    public static create14(
        userId: string,
        requestBody: NewsletterCreateRequest,
    ): CancelablePromise<NewsletterResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/newsletters',
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static reject1(
        id: string,
    ): CancelablePromise<NewsletterResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/admin/newsletters/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static approve1(
        id: string,
    ): CancelablePromise<NewsletterResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/admin/newsletters/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param userId
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static mine1(
        userId: string,
    ): CancelablePromise<Array<NewsletterResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/newsletters/mine',
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param status
     * @returns NewsletterResponse OK
     * @throws ApiError
     */
    public static adminList(
        status?: 'PENDING' | 'APPROVED' | 'REJECTED',
    ): CancelablePromise<Array<NewsletterResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/admin/newsletters',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static delete17(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/admin/newsletters/{id}',
            path: {
                'id': id,
            },
        });
    }
}
