/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FixedAsset } from '../models/FixedAsset';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FixedAssetControllerService {
    /**
     * @param id
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static findById(
        id: string,
    ): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static update12(
        id: string,
        requestBody: FixedAsset,
    ): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static delete7(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param status
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static findAll(
        status?: string,
    ): CancelablePromise<Array<FixedAsset>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fixed-assets',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static create37(
        requestBody: FixedAsset,
    ): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static sell(
        id: string,
        requestBody: FixedAsset,
    ): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets/{id}/sell',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static discard(
        id: string,
    ): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets/{id}/discard',
            path: {
                'id': id,
            },
        });
    }
}
