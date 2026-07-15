/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CategoryCreateDTO } from '../models/CategoryCreateDTO';
import type { CategoryEntity } from '../models/CategoryEntity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CategoryControllerService {
    /**
     * Obtenir une catégorie par son ID
     * @param categoryId
     * @returns CategoryEntity Catégorie récupérée avec succès
     * @throws ApiError
     */
    public static getCategoryById(
        categoryId: string,
    ): CancelablePromise<CategoryEntity> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/categories/{categoryId}',
            path: {
                'categoryId': categoryId,
            },
            errors: {
                404: `Catégorie non trouvée`,
            },
        });
    }
    /**
     * Mettre à jour une catégorie
     * @param categoryId
     * @param requestBody
     * @returns CategoryEntity Catégorie mise à jour avec succès
     * @throws ApiError
     */
    public static updateCategory(
        categoryId: string,
        requestBody: CategoryCreateDTO,
    ): CancelablePromise<CategoryEntity> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/categories/{categoryId}',
            path: {
                'categoryId': categoryId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données invalides`,
                404: `Catégorie non trouvée`,
            },
        });
    }
    /**
     * Supprimer une catégorie
     * @param categoryId
     * @returns void
     * @throws ApiError
     */
    public static deleteCategory(
        categoryId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/education/categories/{categoryId}',
            path: {
                'categoryId': categoryId,
            },
            errors: {
                404: `Catégorie non trouvée`,
            },
        });
    }
    /**
     * Récupérer toutes les catégories
     * @returns CategoryEntity Liste des catégories récupérée avec succès
     * @throws ApiError
     */
    public static getAllCategories1(): CancelablePromise<Array<CategoryEntity>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/categories',
            errors: {
                500: `Erreur serveur lors de la récupération des catégories`,
            },
        });
    }
    /**
     * Créer une nouvelle catégorie
     * @param requestBody
     * @returns CategoryEntity Catégorie créée avec succès
     * @throws ApiError
     */
    public static createCategory(
        requestBody: CategoryCreateDTO,
    ): CancelablePromise<CategoryEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/categories',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données invalides`,
            },
        });
    }
}
