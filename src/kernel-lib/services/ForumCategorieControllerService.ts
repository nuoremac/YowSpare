/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Categorie } from '../models/Categorie';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ForumCategorieControllerService {
    /**
     * @param categorieId
     * @returns Categorie OK
     * @throws ApiError
     */
    public static getCategorieById1(
        categorieId: string,
    ): CancelablePromise<Categorie> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/categories/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
        });
    }
    /**
     * @param categorieId
     * @param requestBody
     * @returns Categorie OK
     * @throws ApiError
     */
    public static updateCategorie1(
        categorieId: string,
        requestBody: Categorie,
    ): CancelablePromise<Categorie> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/forum/categories/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param categorieId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCategorie1(
        categorieId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/forum/categories/{categorieId}',
            path: {
                'categorieId': categorieId,
            },
        });
    }
    /**
     * @param groupeId
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static createCategorie1(
        groupeId: string,
        requestBody: Categorie,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/forum/categories/{groupeId}',
            path: {
                'groupeId': groupeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param groupeId
     * @returns Categorie OK
     * @throws ApiError
     */
    public static getCategoriesByGroupeId(
        groupeId: string,
    ): CancelablePromise<Array<Categorie>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/categories/groupe/{groupeId}',
            path: {
                'groupeId': groupeId,
            },
        });
    }
    /**
     * @returns Categorie OK
     * @throws ApiError
     */
    public static getAllCategories2(): CancelablePromise<Array<Categorie>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/forum/categories/all',
        });
    }
}
