/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Post } from '../models/Post';
import type { ReactionResponse } from '../models/ReactionResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PostControllerService {
    /**
     * @param postId
     * @param memberId
     * @returns Post OK
     * @throws ApiError
     */
    public static getPostById(
        postId: string,
        memberId: string,
    ): CancelablePromise<Post> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/posts/{postId}',
            path: {
                'postId': postId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param postId
     * @param memberId
     * @param requestBody
     * @returns Post OK
     * @throws ApiError
     */
    public static updatePost(
        postId: string,
        memberId: string,
        requestBody: Post,
    ): CancelablePromise<Post> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/posts/{postId}',
            path: {
                'postId': postId,
            },
            query: {
                'memberId': memberId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param postId
     * @param memberId
     * @returns any OK
     * @throws ApiError
     */
    public static deletePost(
        postId: string,
        memberId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/forum/posts/{postId}',
            path: {
                'postId': postId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns Post OK
     * @throws ApiError
     */
    public static createPost(
        requestBody: Post,
    ): CancelablePromise<Post> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/posts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param postId
     * @param memberId
     * @returns Post OK
     * @throws ApiError
     */
    public static toggleLike(
        postId: string,
        memberId: string,
    ): CancelablePromise<Post> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/posts/{postId}/like',
            path: {
                'postId': postId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param postId
     * @param memberId
     * @returns ReactionResponse OK
     * @throws ApiError
     */
    public static toggleDislike(
        postId: string,
        memberId: string,
    ): CancelablePromise<ReactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/posts/{postId}/dislike',
            path: {
                'postId': postId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param groupeId
     * @returns Post OK
     * @throws ApiError
     */
    public static getPostsByGroupeId(
        groupeId: string,
    ): CancelablePromise<Array<Post>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/posts/groupe/{groupeId}',
            path: {
                'groupeId': groupeId,
            },
        });
    }
    /**
     * @param categorieId
     * @param memberId
     * @returns Post OK
     * @throws ApiError
     */
    public static getPostsByCategorieId(
        categorieId: string,
        memberId: string,
    ): CancelablePromise<Array<Post>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/posts/categorie/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param auteurId
     * @param memberId
     * @returns Post OK
     * @throws ApiError
     */
    public static getPostsByAuteurId(
        auteurId: string,
        memberId: string,
    ): CancelablePromise<Array<Post>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/posts/auteur/{auteurId}',
            path: {
                'auteurId': auteurId,
            },
            query: {
                'memberId': memberId,
            },
        });
    }
}
