/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EntityStats } from '../models/EntityStats';
import type { Ratings } from '../models/Ratings';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ValuationsService {
    /**
     * Évaluer l'application
     * Permet à un utilisateur d'évaluer l'application avec un score et un commentaire.
     * @param userId
     * @param score
     * @param entityId
     * @param entityType
     * @param feedback
     * @returns string OK
     * @throws ApiError
     */
    public static rateApplication(
        userId: string,
        score: number,
        entityId?: string,
        entityType: 'BLOG' | 'PODCAST' | 'COMMENT' | 'FORUM' | 'DRIVER' | 'AUTHOR' | 'APPLICATION' | 'ORGANISATION' = 'APPLICATION',
        feedback?: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/ratings/rate-application',
            query: {
                'userId': userId,
                'entityId': entityId,
                'entityType': entityType,
                'score': score,
                'feedback': feedback,
            },
        });
    }
    /**
     * Donner un like ou un dislike
     * Permet à un utilisateur d'aimer ou de ne pas aimer une entité.
     * @param userId
     * @param entityId
     * @param entityType
     * @param isLike
     * @returns string Action enregistrée avec succès
     * @throws ApiError
     */
    public static likeOrDislike(
        userId: string,
        entityId: string,
        entityType: 'BLOG' | 'PODCAST' | 'COMMENT' | 'FORUM' | 'DRIVER' | 'AUTHOR' | 'APPLICATION' | 'ORGANISATION',
        isLike: boolean,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/ratings/like-or-dislike',
            query: {
                'userId': userId,
                'entityId': entityId,
                'entityType': entityType,
                'isLike': isLike,
            },
            errors: {
                400: `Paramètres invalides`,
            },
        });
    }
    /**
     * Obtenir toutes les évaluations
     * Récupère toutes les évaluations effectuées.
     * @returns Ratings OK
     * @throws ApiError
     */
    public static getAllRatings(): CancelablePromise<Array<Ratings>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings',
        });
    }
    /**
     * Obtenir le nombre total de likes
     * Retourne le nombre total de likes pour une entité donnée.
     * @param entityId
     * @returns number OK
     * @throws ApiError
     */
    public static getTotalLikes(
        entityId: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/totalLikes',
            query: {
                'entityId': entityId,
            },
        });
    }
    /**
     * Obtenir le nombre total de dislikes
     * Retourne le nombre total de dislikes pour une entité donnée.
     * @param entityId
     * @returns number OK
     * @throws ApiError
     */
    public static getTotalDislikes(
        entityId: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/totalDislikes',
            query: {
                'entityId': entityId,
            },
        });
    }
    /**
     * Contenu le plus liké
     * Retourne l'entité (UUID du contenu) ayant le plus de likes, éventuellement filtrée par type.
     * @param entityType
     * @returns EntityStats OK
     * @throws ApiError
     */
    public static getMostLiked(
        entityType?: 'BLOG' | 'PODCAST' | 'COMMENT' | 'FORUM' | 'DRIVER' | 'AUTHOR' | 'APPLICATION' | 'ORGANISATION',
    ): CancelablePromise<EntityStats> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/most-liked',
            query: {
                'entityType': entityType,
            },
        });
    }
    /**
     * Contenu le plus commenté
     * Retourne l'UUID du contenu ayant le plus de commentaires.
     * @returns string OK
     * @throws ApiError
     */
    public static getMostCommented(): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/most-commented',
        });
    }
    /**
     * Vérifie si un utilisateur a liké
     * Retourne un booléen indiquant si l'utilisateur a liké une entité.
     * @param userId
     * @param entityId
     * @returns boolean OK
     * @throws ApiError
     */
    public static hasUserLiked(
        userId: string,
        entityId: string,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/hasLiked',
            query: {
                'userId': userId,
                'entityId': entityId,
            },
        });
    }
    /**
     * Vérifie si un utilisateur a disliké
     * Retourne un booléen indiquant si l'utilisateur a disliké une entité.
     * @param userId
     * @param entityId
     * @returns boolean OK
     * @throws ApiError
     */
    public static hasUserDisliked(
        userId: string,
        entityId: string,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/ratings/hasDisliked',
            query: {
                'userId': userId,
                'entityId': entityId,
            },
        });
    }
}
