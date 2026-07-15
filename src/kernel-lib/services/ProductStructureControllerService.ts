/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddVariantAttributeRequest } from '../models/AddVariantAttributeRequest';
import type { ApiResponseBatchResponse } from '../models/ApiResponseBatchResponse';
import type { ApiResponseCategoryI18nResponse } from '../models/ApiResponseCategoryI18nResponse';
import type { ApiResponseListBatchResponse } from '../models/ApiResponseListBatchResponse';
import type { ApiResponseListCategoryI18nResponse } from '../models/ApiResponseListCategoryI18nResponse';
import type { ApiResponseListMediaAssetResponse } from '../models/ApiResponseListMediaAssetResponse';
import type { ApiResponseListVariantAttributeResponse } from '../models/ApiResponseListVariantAttributeResponse';
import type { ApiResponseListVariantPriceResponse } from '../models/ApiResponseListVariantPriceResponse';
import type { ApiResponseListVariantResponse } from '../models/ApiResponseListVariantResponse';
import type { ApiResponseMediaAssetResponse } from '../models/ApiResponseMediaAssetResponse';
import type { ApiResponseProductSpecResponse } from '../models/ApiResponseProductSpecResponse';
import type { ApiResponseVariantAttributeResponse } from '../models/ApiResponseVariantAttributeResponse';
import type { ApiResponseVariantPriceResponse } from '../models/ApiResponseVariantPriceResponse';
import type { ApiResponseVariantResponse } from '../models/ApiResponseVariantResponse';
import type { CreateBatchRequest } from '../models/CreateBatchRequest';
import type { CreateMediaAssetRequest } from '../models/CreateMediaAssetRequest';
import type { CreateVariantRequest } from '../models/CreateVariantRequest';
import type { DefineVariantPriceRequest } from '../models/DefineVariantPriceRequest';
import type { UpsertCategoryTranslationRequest } from '../models/UpsertCategoryTranslationRequest';
import type { UpsertProductSpecRequest } from '../models/UpsertProductSpecRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductStructureControllerService {
    /**
     * @param productId
     * @returns ApiResponseProductSpecResponse OK
     * @throws ApiError
     */
    public static getProductSpec(
        productId: string,
    ): CancelablePromise<ApiResponseProductSpecResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/spec',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @param productId
     * @param requestBody
     * @returns ApiResponseProductSpecResponse OK
     * @throws ApiError
     */
    public static upsertProductSpec(
        productId: string,
        requestBody: UpsertProductSpecRequest,
    ): CancelablePromise<ApiResponseProductSpecResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/products/{productId}/spec',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param variantId
     * @returns ApiResponseListVariantPriceResponse OK
     * @throws ApiError
     */
    public static listVariantPrices(
        variantId: string,
    ): CancelablePromise<ApiResponseListVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/prices',
            path: {
                'variantId': variantId,
            },
        });
    }
    /**
     * @param variantId
     * @param requestBody
     * @returns ApiResponseVariantPriceResponse OK
     * @throws ApiError
     */
    public static defineVariantPrice(
        variantId: string,
        requestBody: DefineVariantPriceRequest,
    ): CancelablePromise<ApiResponseVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/variants/{variantId}/prices',
            path: {
                'variantId': variantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param variantId
     * @returns ApiResponseListVariantAttributeResponse OK
     * @throws ApiError
     */
    public static listVariantAttributes(
        variantId: string,
    ): CancelablePromise<ApiResponseListVariantAttributeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/attributes',
            path: {
                'variantId': variantId,
            },
        });
    }
    /**
     * @param variantId
     * @param requestBody
     * @returns ApiResponseVariantAttributeResponse OK
     * @throws ApiError
     */
    public static addVariantAttribute(
        variantId: string,
        requestBody: AddVariantAttributeRequest,
    ): CancelablePromise<ApiResponseVariantAttributeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/variants/{variantId}/attributes',
            path: {
                'variantId': variantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param productId
     * @returns ApiResponseListVariantResponse OK
     * @throws ApiError
     */
    public static listVariants(
        productId: string,
    ): CancelablePromise<ApiResponseListVariantResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/variants',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @param productId
     * @param requestBody
     * @returns ApiResponseVariantResponse OK
     * @throws ApiError
     */
    public static createVariant(
        productId: string,
        requestBody: CreateVariantRequest,
    ): CancelablePromise<ApiResponseVariantResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/variants',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param productId
     * @returns ApiResponseListBatchResponse OK
     * @throws ApiError
     */
    public static listBatches(
        productId: string,
    ): CancelablePromise<ApiResponseListBatchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/batches',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @param productId
     * @param requestBody
     * @returns ApiResponseBatchResponse OK
     * @throws ApiError
     */
    public static createBatch1(
        productId: string,
        requestBody: CreateBatchRequest,
    ): CancelablePromise<ApiResponseBatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/batches',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param categoryId
     * @returns ApiResponseListCategoryI18nResponse OK
     * @throws ApiError
     */
    public static listCategoryTranslations(
        categoryId: string,
    ): CancelablePromise<ApiResponseListCategoryI18nResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/product-categories/{categoryId}/translations',
            path: {
                'categoryId': categoryId,
            },
        });
    }
    /**
     * @param categoryId
     * @param requestBody
     * @returns ApiResponseCategoryI18nResponse OK
     * @throws ApiError
     */
    public static upsertCategoryTranslation(
        categoryId: string,
        requestBody: UpsertCategoryTranslationRequest,
    ): CancelablePromise<ApiResponseCategoryI18nResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/product-categories/{categoryId}/translations',
            path: {
                'categoryId': categoryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param targetType
     * @param targetId
     * @returns ApiResponseListMediaAssetResponse OK
     * @throws ApiError
     */
    public static listMediaAssets(
        targetType: string,
        targetId: string,
    ): CancelablePromise<ApiResponseListMediaAssetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/media-assets',
            query: {
                'targetType': targetType,
                'targetId': targetId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseMediaAssetResponse OK
     * @throws ApiError
     */
    public static createMediaAsset(
        requestBody: CreateMediaAssetRequest,
    ): CancelablePromise<ApiResponseMediaAssetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/media-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param variantId
     * @param priceType
     * @param at
     * @returns ApiResponseVariantPriceResponse OK
     * @throws ApiError
     */
    public static resolveEffectiveVariantPrice(
        variantId: string,
        priceType: string,
        at?: string,
    ): CancelablePromise<ApiResponseVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/prices/effective',
            path: {
                'variantId': variantId,
            },
            query: {
                'priceType': priceType,
                'at': at,
            },
        });
    }
}
