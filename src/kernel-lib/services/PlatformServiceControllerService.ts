/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCatalogServiceView } from '../models/ApiResponseCatalogServiceView';
import type { ApiResponseListCatalogServiceView } from '../models/ApiResponseListCatalogServiceView';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { RegisterExternalServiceRequest } from '../models/RegisterExternalServiceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PlatformServiceControllerService {
    /**
     * @returns ApiResponseListCatalogServiceView OK
     * @throws ApiError
     */
    public static list28(): CancelablePromise<ApiResponseListCatalogServiceView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/platform-services',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCatalogServiceView OK
     * @throws ApiError
     */
    public static register15(
        requestBody: RegisterExternalServiceRequest,
    ): CancelablePromise<ApiResponseCatalogServiceView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/platform-services',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param code
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deactivate15(
        code: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/platform-services/{code}',
            path: {
                'code': code,
            },
        });
    }
}
