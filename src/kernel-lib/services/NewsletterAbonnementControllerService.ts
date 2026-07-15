/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CategorieResponse } from '../models/CategorieResponse';
import type { SubscribeRequest } from '../models/SubscribeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NewsletterAbonnementControllerService {
    /**
     * @param categorieId
     * @param userId
     * @param requestBody
     * @returns void
     * @throws ApiError
     */
    public static subscribe1(
        categorieId: string,
        userId: string,
        requestBody: SubscribeRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/abonnements/categories/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param categorieId
     * @param userId
     * @returns void
     * @throws ApiError
     */
    public static unsubscribe1(
        categorieId: string,
        userId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/abonnements/categories/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @returns CategorieResponse OK
     * @throws ApiError
     */
    public static getMySubscriptions(
        userId: string,
    ): CancelablePromise<Array<CategorieResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/abonnements/categories',
            query: {
                'userId': userId,
            },
        });
    }
}
