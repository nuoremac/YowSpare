/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductCategoryResponse } from '../models/ApiResponseListProductCategoryResponse';
import type { ApiResponseListProductPriceResponse } from '../models/ApiResponseListProductPriceResponse';
import type { ApiResponseProductCategoryResponse } from '../models/ApiResponseProductCategoryResponse';
import type { ApiResponseProductPriceResponse } from '../models/ApiResponseProductPriceResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateProductCategoryRequest } from '../models/CreateProductCategoryRequest';
import type { DefineProductPriceRequest } from '../models/DefineProductPriceRequest';
import type { UpdateProductCategoryRequest } from '../models/UpdateProductCategoryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductCatalogControllerService {
    /**
     * @param productId
     * @returns ApiResponseListProductPriceResponse OK
     * @throws ApiError
     */
    public static listPrices(
        productId: string,
    ): CancelablePromise<ApiResponseListProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/prices',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @param productId
     * @param requestBody
     * @returns ApiResponseProductPriceResponse OK
     * @throws ApiError
     */
    public static definePrice(
        productId: string,
        requestBody: DefineProductPriceRequest,
    ): CancelablePromise<ApiResponseProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/prices',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListProductCategoryResponse OK
     * @throws ApiError
     */
    public static listCategories(
        organizationId: string,
    ): CancelablePromise<ApiResponseListProductCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/product-categories',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseProductCategoryResponse OK
     * @throws ApiError
     */
    public static createCategory1(
        requestBody: CreateProductCategoryRequest,
    ): CancelablePromise<ApiResponseProductCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/product-categories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param categoryId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteCategory1(
        categoryId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/product-categories/{categoryId}',
            path: {
                'categoryId': categoryId,
            },
        });
    }
    /**
     * @param categoryId
     * @param requestBody
     * @returns ApiResponseProductCategoryResponse OK
     * @throws ApiError
     */
    public static updateCategory1(
        categoryId: string,
        requestBody: UpdateProductCategoryRequest,
    ): CancelablePromise<ApiResponseProductCategoryResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/product-categories/{categoryId}',
            path: {
                'categoryId': categoryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param productId
     * @param priceType
     * @param at
     * @returns ApiResponseProductPriceResponse OK
     * @throws ApiError
     */
    public static resolveEffectivePrice(
        productId: string,
        priceType: string,
        at?: string,
    ): CancelablePromise<ApiResponseProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/prices/effective',
            path: {
                'productId': productId,
            },
            query: {
                'priceType': priceType,
                'at': at,
            },
        });
    }
}
