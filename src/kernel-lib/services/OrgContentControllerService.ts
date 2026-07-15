/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrgContentControllerService {
    /**
     * Approuver un podcast au niveau de l'organisation
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static orgApprovePodcast(
        id: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/org/content/podcasts/{id}/org-approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Approuver un cours au niveau de l'organisation
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static orgApproveCourse(
        id: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/org/content/courses/{id}/org-approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Approuver un article de blog au niveau de l'organisation
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static orgApproveBlog(
        id: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/org/content/blogs/{id}/org-approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Lister les contenus d'éducation de mon organisation active
     * @param type
     * @returns any OK
     * @throws ApiError
     */
    public static listOrgContent(
        type: string,
    ): CancelablePromise<Array<any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/org/content',
            query: {
                'type': type,
            },
        });
    }
}
