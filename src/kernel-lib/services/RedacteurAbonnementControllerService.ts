/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RedacteurResponse } from '../models/RedacteurResponse';
import type { SubscribeRequest } from '../models/SubscribeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RedacteurAbonnementControllerService {
    /**
     * @param redacteurId
     * @param userId
     * @param requestBody
     * @returns void
     * @throws ApiError
     */
    public static subscribe(
        redacteurId: string,
        userId: string,
        requestBody: SubscribeRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/redacteurs/{redacteurId}/subscribe',
            path: {
                'redacteurId': redacteurId,
            },
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param redacteurId
     * @param userId
     * @returns void
     * @throws ApiError
     */
    public static unsubscribe(
        redacteurId: string,
        userId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/redacteurs/{redacteurId}/subscribe',
            path: {
                'redacteurId': redacteurId,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @returns RedacteurResponse OK
     * @throws ApiError
     */
    public static getMyFollowedRedacteurs(
        userId: string,
    ): CancelablePromise<Array<RedacteurResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/redacteurs/abonnements',
            query: {
                'userId': userId,
            },
        });
    }
}
