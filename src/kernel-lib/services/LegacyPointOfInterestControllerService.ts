/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPointOfInterestResponse } from '../models/ApiResponseListPointOfInterestResponse';
import type { ApiResponsePointOfInterestResponse } from '../models/ApiResponsePointOfInterestResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreatePointOfInterestRequest } from '../models/CreatePointOfInterestRequest';
import type { LinkPointOfInterestRequest } from '../models/LinkPointOfInterestRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyPointOfInterestControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListPointOfInterestResponse OK
     * @throws ApiError
     */
    public static getAll2(
        organizationId: string,
    ): CancelablePromise<ApiResponseListPointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/pois',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponsePointOfInterestResponse OK
     * @throws ApiError
     */
    public static create28(
        requestBody: CreatePointOfInterestRequest,
    ): CancelablePromise<ApiResponsePointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/pois',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static link(
        requestBody: LinkPointOfInterestRequest,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/pois/link',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @param poiId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static unlink(
        agencyId: string,
        poiId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/pois/link',
            query: {
                'agencyId': agencyId,
                'poiId': poiId,
            },
        });
    }
}
