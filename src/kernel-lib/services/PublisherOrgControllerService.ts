/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DecideDto } from '../models/DecideDto';
import type { PublisherOrgRequest } from '../models/PublisherOrgRequest';
import type { RequestDto } from '../models/RequestDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PublisherOrgControllerService {
    /**
     * Approuver, rejeter ou suspendre le statut d'organisation éditrice (admin)
     * @param id
     * @param requestBody
     * @returns PublisherOrgRequest OK
     * @throws ApiError
     */
    public static decide(
        id: string,
        requestBody: DecideDto,
    ): CancelablePromise<PublisherOrgRequest> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/publisher-orgs/{id}/decide',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lister les demandes de statut (admin)
     * @param status
     * @returns PublisherOrgRequest OK
     * @throws ApiError
     */
    public static list19(
        status?: string,
    ): CancelablePromise<Array<PublisherOrgRequest>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/publisher-orgs',
            query: {
                'status': status,
            },
        });
    }
    /**
     * Demander le statut d'organisation éditrice
     * @param requestBody
     * @returns PublisherOrgRequest OK
     * @throws ApiError
     */
    public static requestPublisherStatus(
        requestBody: RequestDto,
    ): CancelablePromise<PublisherOrgRequest> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/publisher-orgs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Voir le statut d'organisation éditrice de mon organisation active
     * @returns PublisherOrgRequest OK
     * @throws ApiError
     */
    public static getMyRequest1(): CancelablePromise<PublisherOrgRequest> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/publisher-orgs/mine',
        });
    }
}
