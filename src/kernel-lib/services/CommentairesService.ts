/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Comment } from '../models/Comment';
import type { CommentDTO } from '../models/CommentDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CommentairesService {
    /**
     * Récupérer tous les commentaires
     * Cette opération permet de récupérer tous les commentaires existants.
     * @returns Comment Commentaires récupérés avec succès
     * @throws ApiError
     */
    public static getAllComments(): CancelablePromise<Array<Comment>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/comments',
            errors: {
                500: `Erreur interne du serveur`,
            },
        });
    }
    /**
     * Créer un commentaire
     * Permet de créer un commentaire pour une entité donnée.
     * @param requestBody
     * @returns Comment Commentaire créé avec succès
     * @throws ApiError
     */
    public static createComment(
        requestBody: CommentDTO,
    ): CancelablePromise<Comment> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/ratings/comments',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données d'entrée invalides`,
            },
        });
    }
    /**
     * Récupérer les commentaires d'une entité
     * Cette opération permet de récupérer tous les commentaires liés à une entité.
     * @param entityId
     * @returns Comment Commentaires récupérés avec succès
     * @throws ApiError
     */
    public static getCommentsByEntityId(
        entityId: string,
    ): CancelablePromise<Array<Comment>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/comments/by-entityId',
            query: {
                'entityId': entityId,
            },
            errors: {
                404: `Aucun commentaire trouvé`,
                500: `Erreur interne du serveur`,
            },
        });
    }
    /**
     * Supprimer un commentaire
     * Supprime un commentaire à partir de son ID
     * @param commentId ID du commentaire à supprimer
     * @returns void
     * @throws ApiError
     */
    public static deleteComment(
        commentId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/ratings/comments/{commentId}',
            path: {
                'commentId': commentId,
            },
            errors: {
                404: `Commentaire non trouvé`,
            },
        });
    }
}
