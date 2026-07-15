/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseMapStringObject } from '../models/ApiResponseMapStringObject';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PlatformAuthorizationControllerService {
    /**
     * @param service
     * @returns ApiResponseMapStringObject OK
     * @throws ApiError
     */
    public static authorize(
        service: string,
    ): CancelablePromise<ApiResponseMapStringObject> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/me/authorize',
            query: {
                'service': service,
            },
        });
    }
}
