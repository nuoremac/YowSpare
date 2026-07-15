/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AbonnementCreateDTO } from '../models/AbonnementCreateDTO';
import type { AbonnementResponseDTO } from '../models/AbonnementResponseDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AbonnementControllerService {
    /**
     * S'abonner à un contenu (Blog, Podcast, Course)
     * @param xUserId
     * @param requestBody
     * @returns AbonnementResponseDTO Abonnement créé avec succès
     * @throws ApiError
     */
    public static subscribe2(
        xUserId: string,
        requestBody: AbonnementCreateDTO,
    ): CancelablePromise<AbonnementResponseDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/abonnements',
            headers: {
                'X-User-Id': xUserId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Requête invalide ou abonnement existant`,
            },
        });
    }
    /**
     * Obtenir la liste des abonnements d'un utilisateur
     * @param xUserId
     * @returns AbonnementResponseDTO OK
     * @throws ApiError
     */
    public static getUserSubscriptions(
        xUserId: string,
    ): CancelablePromise<Array<AbonnementResponseDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/abonnements/user',
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * Obtenir le nombre d'abonnés pour un contenu spécifique
     * @param contentId
     * @returns number OK
     * @throws ApiError
     */
    public static getSubscriptionCount(
        contentId: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/abonnements/content/{contentId}/count',
            path: {
                'contentId': contentId,
            },
        });
    }
    /**
     * Vérifier si un utilisateur est abonné à un contenu
     * @param xUserId
     * @param contentId
     * @returns boolean OK
     * @throws ApiError
     */
    public static checkSubscription(
        xUserId: string,
        contentId: string,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/abonnements/content/{contentId}/check',
            path: {
                'contentId': contentId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * Obtenir le nombre d'abonnés distincts pour un auteur (tous contenus confondus)
     * @param authorId
     * @returns number OK
     * @throws ApiError
     */
    public static getFollowerCount(
        authorId: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/abonnements/author/{authorId}/followers/count',
            path: {
                'authorId': authorId,
            },
        });
    }
    /**
     * Se désabonner d'un contenu
     * @param xUserId
     * @param contentId
     * @returns void
     * @throws ApiError
     */
    public static unsubscribe2(
        xUserId: string,
        contentId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/education/abonnements/{contentId}',
            path: {
                'contentId': contentId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
}
