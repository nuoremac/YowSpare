/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Favorite } from '../models/Favorite';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FavoriteControllerService {
    /**
     * Ajouter ou supprimer un favori
     * Permet à un utilisateur d'ajouter ou de retirer une entité de ses favoris.
     * @param userId ID de l'utilisateur
     * @param entityId ID de l'entité à ajouter ou retirer des favoris
     * @param entityType Type de l'entité (ex: blog, podcast)
     * @returns string Action enregistrée avec succès
     * @throws ApiError
     */
    public static toggleFavorite(
        userId: string,
        entityId: string,
        entityType: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/favorites/toggle',
            query: {
                'userId': userId,
                'entity_id': entityId,
                'entityType': entityType,
            },
            errors: {
                400: `Paramètres invalides`,
            },
        });
    }
    /**
     * Récupérer les favoris d'un utilisateur
     * Retourne la liste des favoris associés à l'ID utilisateur fourni
     * @param userId Identifiant de l'utilisateur
     * @returns Favorite Liste des favoris récupérée avec succès
     * @throws ApiError
     */
    public static getFavoritesByUserId(
        userId: string,
    ): CancelablePromise<Array<Favorite>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/favorites/{userId}',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * Obtenir le nombre total de favoris pour une entité
     * Retourne le nombre total de fois où une entité a été ajoutée en favori.
     * @param entityId ID de l'entité pour laquelle récupérer le nombre de favoris
     * @returns number Nombre total de favoris récupéré avec succès
     * @throws ApiError
     */
    public static getFavoriteCountBlog(
        entityId: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/favorites/count/{entity_id}',
            path: {
                'entity_id': entityId,
            },
        });
    }
    /**
     * Obtenir tous les favoris
     * Récupère tous les favoris enregistrés.
     * @returns Favorite Liste des favoris récupérée avec succès
     * @throws ApiError
     */
    public static getAllFavorites(): CancelablePromise<Array<Favorite>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/favorites/all',
        });
    }
}
