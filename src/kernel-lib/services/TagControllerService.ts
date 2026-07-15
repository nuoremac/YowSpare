/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TagCreateDTO } from '../models/TagCreateDTO';
import type { TagEntity } from '../models/TagEntity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TagControllerService {
    /**
     * Récupérer un tag par ID
     * @param tagId
     * @returns TagEntity Tag récupéré avec succès
     * @throws ApiError
     */
    public static getTag(
        tagId: string,
    ): CancelablePromise<TagEntity> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/tags/{tagId}',
            path: {
                'tagId': tagId,
            },
            errors: {
                404: `Tag non trouvé avec l'ID spécifié`,
            },
        });
    }
    /**
     * Mettre à jour un tag existant
     * @param tagId
     * @param requestBody
     * @returns TagEntity Tag mis à jour avec succès
     * @throws ApiError
     */
    public static updateTag(
        tagId: string,
        requestBody: TagCreateDTO,
    ): CancelablePromise<TagEntity> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/tags/{tagId}',
            path: {
                'tagId': tagId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données invalides dans la requête`,
                404: `Tag non trouvé avec l'ID spécifié`,
            },
        });
    }
    /**
     * Récupérer tous les tags
     * @returns TagEntity Liste des tags récupérée avec succès
     * @throws ApiError
     */
    public static getAllTags(): CancelablePromise<Array<TagEntity>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/tags',
            errors: {
                500: `Erreur serveur lors de la récupération des tags`,
            },
        });
    }
    /**
     * Créer un nouveau tag
     * @param requestBody
     * @returns TagEntity Tag créé avec succès
     * @throws ApiError
     */
    public static createTag(
        requestBody: TagCreateDTO,
    ): CancelablePromise<TagEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/tags',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données invalides dans la requête`,
            },
        });
    }
}
