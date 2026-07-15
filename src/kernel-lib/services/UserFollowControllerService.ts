/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FollowCountsView } from '../models/FollowCountsView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserFollowControllerService {
    /**
     * @param followedId
     * @param xUserId
     * @returns any OK
     * @throws ApiError
     */
    public static follow(
        followedId: string,
        xUserId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/follows/{followedId}',
            path: {
                'followedId': followedId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * @param followedId
     * @param xUserId
     * @returns any OK
     * @throws ApiError
     */
    public static unfollow(
        followedId: string,
        xUserId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/education/follows/{followedId}',
            path: {
                'followedId': followedId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * @param userId
     * @returns string OK
     * @throws ApiError
     */
    public static getFollowing(
        userId: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/follows/{userId}/following',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @returns string OK
     * @throws ApiError
     */
    public static getFollowers(
        userId: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/follows/{userId}/followers',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @param userId
     * @param xUserId
     * @returns FollowCountsView OK
     * @throws ApiError
     */
    public static getCounts(
        userId: string,
        xUserId?: string,
    ): CancelablePromise<FollowCountsView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/follows/{userId}/counts',
            path: {
                'userId': userId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
}
