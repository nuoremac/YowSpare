/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductLocationResponse } from '../models/ApiResponseListProductLocationResponse';
import type { ApiResponseProductLocationResponse } from '../models/ApiResponseProductLocationResponse';
import type { UpsertProductLocationRequest } from '../models/UpsertProductLocationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehouseLocationControllerService {
    /**
     * @param agencyId
     * @param productId
     * @param requestBody
     * @returns ApiResponseProductLocationResponse OK
     * @throws ApiError
     */
    public static upsertLocation(
        agencyId: string,
        productId: string,
        requestBody: UpsertProductLocationRequest,
    ): CancelablePromise<ApiResponseProductLocationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/spare/warehouses/{agencyId}/product-locations/{productId}',
            path: {
                'agencyId': agencyId,
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @returns ApiResponseListProductLocationResponse OK
     * @throws ApiError
     */
    public static listLocations(
        agencyId: string,
    ): CancelablePromise<ApiResponseListProductLocationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/warehouses/{agencyId}/product-locations',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param productId
     * @returns ApiResponseListProductLocationResponse OK
     * @throws ApiError
     */
    public static listLocationsForProduct(
        productId: string,
    ): CancelablePromise<ApiResponseListProductLocationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/warehouses/products/{productId}/locations',
            path: {
                'productId': productId,
            },
        });
    }
}
