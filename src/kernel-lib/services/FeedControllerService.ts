/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FeedItemDTO } from '../models/FeedItemDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FeedControllerService {
    /**
     * Fil d'actualité des podcasts (personnalisé si abonnements)
     * @param xUserId
     * @param limit
     * @returns FeedItemDTO OK
     * @throws ApiError
     */
    public static getPodcastFeed(
        xUserId?: string,
        limit: number = 20,
    ): CancelablePromise<Array<FeedItemDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/feed/podcasts',
            headers: {
                'X-User-Id': xUserId,
            },
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * Fil d'actualité des cours (personnalisé si abonnements)
     * @param xUserId
     * @param limit
     * @returns FeedItemDTO OK
     * @throws ApiError
     */
    public static getCourseFeed(
        xUserId?: string,
        limit: number = 20,
    ): CancelablePromise<Array<FeedItemDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/feed/courses',
            headers: {
                'X-User-Id': xUserId,
            },
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * Fil d'actualité des blogs (personnalisé si abonnements)
     * @param xUserId
     * @param limit
     * @returns FeedItemDTO OK
     * @throws ApiError
     */
    public static getBlogFeed(
        xUserId?: string,
        limit: number = 20,
    ): CancelablePromise<Array<FeedItemDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/feed/blogs',
            headers: {
                'X-User-Id': xUserId,
            },
            query: {
                'limit': limit,
            },
        });
    }
}
