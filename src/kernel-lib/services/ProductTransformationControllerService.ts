/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductTransformationResponse } from '../models/ApiResponseListProductTransformationResponse';
import type { ApiResponseProductTransformationResponse } from '../models/ApiResponseProductTransformationResponse';
import type { RecordTransformationRequest } from '../models/RecordTransformationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductTransformationControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListProductTransformationResponse OK
     * @throws ApiError
     */
    public static list32(
        organizationId: string,
        agencyId: string,
    ): CancelablePromise<ApiResponseListProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/transformations',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseProductTransformationResponse OK
     * @throws ApiError
     */
    public static create32(
        requestBody: RecordTransformationRequest,
    ): CancelablePromise<ApiResponseProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transformations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param transformationId
     * @returns ApiResponseProductTransformationResponse OK
     * @throws ApiError
     */
    public static validate5(
        transformationId: string,
    ): CancelablePromise<ApiResponseProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transformations/{transformationId}/validate',
            path: {
                'transformationId': transformationId,
            },
        });
    }
}
