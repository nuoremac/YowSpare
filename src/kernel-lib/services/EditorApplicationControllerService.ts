/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EditorApplication } from '../models/EditorApplication';
import type { EditorApplicationCreateDTO } from '../models/EditorApplicationCreateDTO';
import type { EditorApplicationStatusDTO } from '../models/EditorApplicationStatusDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EditorApplicationControllerService {
    /**
     * Lister les candidatures (admin), filtre ?status=
     * @param status
     * @returns EditorApplication OK
     * @throws ApiError
     */
    public static list20(
        status?: string,
    ): CancelablePromise<Array<EditorApplication>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/editor-applications',
            query: {
                'status': status,
            },
        });
    }
    /**
     * Soumettre une candidature pour devenir rédacteur
     * @param requestBody
     * @returns EditorApplication OK
     * @throws ApiError
     */
    public static submit2(
        requestBody: EditorApplicationCreateDTO,
    ): CancelablePromise<EditorApplication> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/editor-applications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Changer le statut d'une candidature (admin)
     * @param id
     * @param requestBody
     * @returns EditorApplication OK
     * @throws ApiError
     */
    public static setStatus(
        id: string,
        requestBody: EditorApplicationStatusDTO,
    ): CancelablePromise<EditorApplication> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/editor-applications/{id}/status',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Mes candidatures (utilisateur courant)
     * @returns EditorApplication OK
     * @throws ApiError
     */
    public static mine2(): CancelablePromise<Array<EditorApplication>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/editor-applications/me',
        });
    }
}
