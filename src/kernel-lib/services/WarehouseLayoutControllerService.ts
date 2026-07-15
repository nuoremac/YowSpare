/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseWarehouseLayoutResponse } from '../models/ApiResponseWarehouseLayoutResponse';
import type { WarehouseLayoutRequest } from '../models/WarehouseLayoutRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehouseLayoutControllerService {
    /**
     * @param agencyId
     * @returns ApiResponseWarehouseLayoutResponse OK
     * @throws ApiError
     */
    public static getLayout(
        agencyId: string,
    ): CancelablePromise<ApiResponseWarehouseLayoutResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/warehouses/{agencyId}/layout',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseWarehouseLayoutResponse OK
     * @throws ApiError
     */
    public static putLayout(
        agencyId: string,
        requestBody: WarehouseLayoutRequest,
    ): CancelablePromise<ApiResponseWarehouseLayoutResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/spare/warehouses/{agencyId}/layout',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
