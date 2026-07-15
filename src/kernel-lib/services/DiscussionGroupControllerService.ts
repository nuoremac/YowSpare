/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DiscussionGroup } from '../models/DiscussionGroup';
import type { JoinRequest } from '../models/JoinRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DiscussionGroupControllerService {
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static validateForum(
        id: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/groups/{id}/validate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static rejectForum(
        id: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/groups/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param groupId
     * @returns DiscussionGroup OK
     * @throws ApiError
     */
    public static getDiscussionGroupById(
        groupId: string,
    ): CancelablePromise<DiscussionGroup> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/groups/{groupId}',
            path: {
                'groupId': groupId,
            },
        });
    }
    /**
     * @param groupId
     * @param requestBody
     * @returns DiscussionGroup OK
     * @throws ApiError
     */
    public static updateDiscussionGroup(
        groupId: string,
        requestBody: DiscussionGroup,
    ): CancelablePromise<DiscussionGroup> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/groups/{groupId}',
            path: {
                'groupId': groupId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param groupId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteDiscussionGroup(
        groupId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/forum/groups/{groupId}',
            path: {
                'groupId': groupId,
            },
        });
    }
    /**
     * @param requestId
     * @param adminId
     * @returns any OK
     * @throws ApiError
     */
    public static rejectJoinRequest(
        requestId: string,
        adminId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/groups/requests/{requestId}/reject',
            path: {
                'requestId': requestId,
            },
            query: {
                'adminId': adminId,
            },
        });
    }
    /**
     * @param requestId
     * @param adminId
     * @returns any OK
     * @throws ApiError
     */
    public static approveJoinRequest(
        requestId: string,
        adminId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/groups/requests/{requestId}/approve',
            path: {
                'requestId': requestId,
            },
            query: {
                'adminId': adminId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static createDiscussionGroup(
        requestBody: DiscussionGroup,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/groups',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param groupId
     * @returns JoinRequest OK
     * @throws ApiError
     */
    public static getPendingRequests(
        groupId: string,
    ): CancelablePromise<Array<JoinRequest>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/groups/{groupId}/requests',
            path: {
                'groupId': groupId,
            },
        });
    }
    /**
     * @param groupId
     * @param userId
     * @returns any OK
     * @throws ApiError
     */
    public static requestToJoinCommunity(
        groupId: string,
        userId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/groups/{groupId}/requests',
            path: {
                'groupId': groupId,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param groupId
     * @param memberId
     * @returns any OK
     * @throws ApiError
     */
    public static addMemberToCommunity(
        groupId: string,
        memberId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/groups/{groupId}/members',
            path: {
                'groupId': groupId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @returns DiscussionGroup OK
     * @throws ApiError
     */
    public static getPublicForums(): CancelablePromise<Array<DiscussionGroup>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/groups/public',
        });
    }
    /**
     * @param userId
     * @returns DiscussionGroup OK
     * @throws ApiError
     */
    public static getMyDiscussionGroups(
        userId: string,
    ): CancelablePromise<Array<DiscussionGroup>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/groups/mine',
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @returns DiscussionGroup OK
     * @throws ApiError
     */
    public static getAllDiscussionGroups(): CancelablePromise<Array<DiscussionGroup>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/groups/all',
        });
    }
}
