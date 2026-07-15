/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserPublicProfile } from '../models/UserPublicProfile';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserProfileControllerService {
    /**
     * @param userId
     * @param xUserId
     * @returns UserPublicProfile OK
     * @throws ApiError
     */
    public static getPublicProfile(
        userId: string,
        xUserId?: string,
    ): CancelablePromise<UserPublicProfile> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/users/{userId}/profile',
            path: {
                'userId': userId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
}
