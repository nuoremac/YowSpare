/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataBuffer } from '../models/DataBuffer';
import type { NewsletterContentCreateRequest } from '../models/NewsletterContentCreateRequest';
import type { NewsletterContentResponse } from '../models/NewsletterContentResponse';
import type { NewsletterContentUpdateRequest } from '../models/NewsletterContentUpdateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NewsletterContentControllerService {
    /**
     * @param id
     * @param userId
     * @param requestBody
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static update9(
        id: string,
        userId: string,
        requestBody: NewsletterContentUpdateRequest,
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/newsletter/contents/{id}',
            path: {
                'id': id,
            },
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static delete5(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/newsletter/contents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param newsletterId
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static byNewsletter(
        newsletterId: string,
    ): CancelablePromise<Array<NewsletterContentResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/newsletters/{newsletterId}/contents',
            path: {
                'newsletterId': newsletterId,
            },
        });
    }
    /**
     * @param newsletterId
     * @param userId
     * @param requestBody
     * @returns NewsletterContentResponse Created
     * @throws ApiError
     */
    public static create15(
        newsletterId: string,
        userId: string,
        requestBody: NewsletterContentCreateRequest,
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/newsletters/{newsletterId}/contents',
            path: {
                'newsletterId': newsletterId,
            },
            query: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param userId
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static submit1(
        id: string,
        userId: string,
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/contents/{id}/submit',
            path: {
                'id': id,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param id
     * @param userId
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static publish(
        id: string,
        userId: string,
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/contents/{id}/publish',
            path: {
                'id': id,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param id
     * @param userId
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static orgApprove(
        id: string,
        userId: string,
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/contents/{id}/org-approve',
            path: {
                'id': id,
            },
            query: {
                'userId': userId,
            },
        });
    }
    /**
     * @param id
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static getCover(
        id: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/contents/{id}/cover',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param formData
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static uploadCover(
        id: string,
        formData?: {
            cover: Blob;
        },
    ): CancelablePromise<NewsletterContentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/contents/{id}/cover',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param statut
     * @returns NewsletterContentResponse OK
     * @throws ApiError
     */
    public static byStatut(
        statut?: 'DRAFT' | 'PUBLISHED' | 'SUBMITTED' | 'REJECTED' | 'APPROVED' | 'ORG_APPROVED',
    ): CancelablePromise<Array<NewsletterContentResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/contents',
            query: {
                'statut': statut,
            },
        });
    }
}
