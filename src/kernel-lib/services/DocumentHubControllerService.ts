/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDocumentHubOverview } from '../models/ApiResponseDocumentHubOverview';
import type { ApiResponseDocumentLinkView } from '../models/ApiResponseDocumentLinkView';
import type { ApiResponseListDocumentLinkView } from '../models/ApiResponseListDocumentLinkView';
import type { AttachDocumentRequest } from '../models/AttachDocumentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DocumentHubControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseDocumentLinkView OK
     * @throws ApiError
     */
    public static attachDocument(
        requestBody: AttachDocumentRequest,
    ): CancelablePromise<ApiResponseDocumentLinkView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/document-hub/links',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param targetType
     * @param targetId
     * @returns ApiResponseListDocumentLinkView OK
     * @throws ApiError
     */
    public static listTargetDocuments(
        targetType: string,
        targetId: string,
    ): CancelablePromise<ApiResponseListDocumentLinkView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/document-hub/targets/{targetType}/{targetId}',
            path: {
                'targetType': targetType,
                'targetId': targetId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListDocumentLinkView OK
     * @throws ApiError
     */
    public static listOrganizationDocuments(
        organizationId: string,
    ): CancelablePromise<ApiResponseListDocumentLinkView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/document-hub/organizations/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseDocumentHubOverview OK
     * @throws ApiError
     */
    public static overview1(
        organizationId: string,
    ): CancelablePromise<ApiResponseDocumentHubOverview> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/document-hub/organizations/{organizationId}/overview',
            path: {
                'organizationId': organizationId,
            },
        });
    }
}
