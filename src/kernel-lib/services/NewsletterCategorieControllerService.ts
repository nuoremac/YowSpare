/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CategorieRequest } from '../models/CategorieRequest';
import type { CategorieResponse } from '../models/CategorieResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NewsletterCategorieControllerService {
    /**
     * @param id
     * @returns CategorieResponse OK
     * @throws ApiError
     */
    public static getCategorieById(
        id: string,
    ): CancelablePromise<CategorieResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/categorie/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param description
     * @returns CategorieResponse OK
     * @throws ApiError
     */
    public static updateCategorie(
        id: string,
        description: string,
    ): CancelablePromise<CategorieResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/newsletter/categorie/{id}',
            path: {
                'id': id,
            },
            query: {
                'description': description,
            },
        });
    }
    /**
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteCategorie(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/categorie/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CategorieResponse OK
     * @throws ApiError
     */
    public static getAllCategories(): CancelablePromise<Array<CategorieResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/categorie',
        });
    }
    /**
     * @param requestBody
     * @returns CategorieResponse Created
     * @throws ApiError
     */
    public static createCategorie(
        requestBody: CategorieRequest,
    ): CancelablePromise<CategorieResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/categorie',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param nom
     * @returns CategorieResponse OK
     * @throws ApiError
     */
    public static getCategorieByNom(
        nom: string,
    ): CancelablePromise<CategorieResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/categorie/nom/{nom}',
            path: {
                'nom': nom,
            },
        });
    }
}
