/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommentReply } from '../models/CommentReply';
import type { CommentReplyDTO } from '../models/CommentReplyDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RPonsesAuxCommentairesService {
    /**
     * Créer une réponse à un commentaire
     * Crée une réponse pour un commentaire donné.
     * @param requestBody
     * @returns CommentReply Réponse créée avec succès
     * @throws ApiError
     */
    public static createReply(
        requestBody: CommentReplyDTO,
    ): CancelablePromise<CommentReply> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/ratings/comment_replies',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Erreur de validation dans les données`,
            },
        });
    }
    /**
     * Récupérer toutes les réponses
     * Récupère toutes les réponses associées à un commentaire donné.
     * @param commentId L'ID du commentaire pour lequel récupérer les réponses
     * @returns CommentReply Réponses récupérées avec succès
     * @throws ApiError
     */
    public static getRepliesForComment(
        commentId: string,
    ): CancelablePromise<Array<CommentReply>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/comment_replies/{commentId}',
            path: {
                'commentId': commentId,
            },
            errors: {
                404: `Aucune réponse trouvée pour ce commentaire`,
            },
        });
    }
    /**
     * Créer une réponse à un commentaire
     * Crée une réponse pour un commentaire donné.
     * @param commentId L'ID du commentaire auquel la réponse est liée
     * @param requestBody
     * @returns CommentReply Réponse créée avec succès
     * @throws ApiError
     */
    public static createReply1(
        commentId: string,
        requestBody: CommentReplyDTO,
    ): CancelablePromise<CommentReply> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/ratings/comment_replies/{commentId}',
            path: {
                'commentId': commentId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `ID du commentaire ne correspond pas`,
            },
        });
    }
    /**
     * Récupérer toutes les réponses
     * Récupère toutes les réponses existantes.
     * @returns CommentReply Réponses récupérées avec succès
     * @throws ApiError
     */
    public static getAllReplies(): CancelablePromise<Array<CommentReply>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/comment_replies/replies',
        });
    }
    /**
     * Supprimer une réponse
     * Supprime une réponse spécifique par son ID.
     * @param replyId
     * @returns void
     * @throws ApiError
     */
    public static deleteReply(
        replyId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/ratings/comment_replies/{replyId}',
            path: {
                'replyId': replyId,
            },
            errors: {
                404: `Réponse non trouvée`,
            },
        });
    }
}
