/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LecteurResponse } from '../models/LecteurResponse';
import type { SubscribeRequest } from '../models/SubscribeRequest';
import type { UpdateCategoriesRequest } from '../models/UpdateCategoriesRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LecteurControlleurService {
    /**
     * @param userId
     * @param requestBody
     * @returns LecteurResponse OK
     * @throws ApiError
     */
    public static updateCategories(
        userId: string,
        requestBody: UpdateCategoriesRequest,
    ): CancelablePromise<LecteurResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/newsletter/lecteurs/{userId}/categories',
            path: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param userId
     * @returns LecteurResponse OK
     * @throws ApiError
     */
    public static unsubscribeFromAllCategories(
        userId: string,
    ): CancelablePromise<LecteurResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/lecteurs/{userId}/categories',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @param newsletterId
     * @returns void
     * @throws ApiError
     */
    public static unsubscribeFromNewsletter(
        userId: string,
        newsletterId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/lecteurs/{userId}/unsubscribe/{newsletterId}',
            path: {
                'userId': userId,
                'newsletterId': newsletterId,
            },
        });
    }
    /**
     * @param userId
     * @param requestBody
     * @returns LecteurResponse OK
     * @throws ApiError
     */
    public static subscribeToCategories(
        userId: string,
        requestBody: SubscribeRequest,
    ): CancelablePromise<LecteurResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/lecteurs/{userId}/subscribe',
            path: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param userId
     * @returns LecteurResponse OK
     * @throws ApiError
     */
    public static getPreferences(
        userId: string,
    ): CancelablePromise<LecteurResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/lecteurs/{userId}/preferences',
            path: {
                'userId': userId,
            },
        });
    }
}
