/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Commentaire } from '../models/Commentaire';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CommentaireControllerService {
    /**
     * @param commentaireId
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static updateCommentaire(
        commentaireId: string,
        requestBody: Commentaire,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/commentaires/{commentaireId}',
            path: {
                'commentaireId': commentaireId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param commentaireId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCommentaire(
        commentaireId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/forum/commentaires/{commentaireId}',
            path: {
                'commentaireId': commentaireId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static createCommentaire(
        requestBody: Commentaire,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/commentaires/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param postId
     * @returns Commentaire OK
     * @throws ApiError
     */
    public static getCommentairesByPost(
        postId: string,
    ): CancelablePromise<Array<Commentaire>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/commentaires/post/{postId}',
            path: {
                'postId': postId,
            },
        });
    }
}
