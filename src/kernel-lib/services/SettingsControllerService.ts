/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDocumentSequenceResponse } from '../models/ApiResponseDocumentSequenceResponse';
import type { ApiResponseListDocumentSequenceResponse } from '../models/ApiResponseListDocumentSequenceResponse';
import type { UpsertDocumentSequenceRequest } from '../models/UpsertDocumentSequenceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SettingsControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListDocumentSequenceResponse OK
     * @throws ApiError
     */
    public static listSequences(
        organizationId: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListDocumentSequenceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/settings/document-sequences',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseDocumentSequenceResponse OK
     * @throws ApiError
     */
    public static upsertSequence(
        requestBody: UpsertDocumentSequenceRequest,
    ): CancelablePromise<ApiResponseDocumentSequenceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/settings/document-sequences',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
