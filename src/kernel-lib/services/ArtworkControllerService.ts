/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseArtworkCommentResponse } from '../models/ApiResponseArtworkCommentResponse';
import type { ApiResponseArtworkInvoiceLinkResponse } from '../models/ApiResponseArtworkInvoiceLinkResponse';
import type { ApiResponseArtworkLikeResponse } from '../models/ApiResponseArtworkLikeResponse';
import type { ApiResponseArtworkMediaResponse } from '../models/ApiResponseArtworkMediaResponse';
import type { ApiResponseArtworkProductLinkResponse } from '../models/ApiResponseArtworkProductLinkResponse';
import type { ApiResponseArtworkResponse } from '../models/ApiResponseArtworkResponse';
import type { ApiResponseArtworkSaleLinkResponse } from '../models/ApiResponseArtworkSaleLinkResponse';
import type { ApiResponseListArtworkCommentResponse } from '../models/ApiResponseListArtworkCommentResponse';
import type { ApiResponseListArtworkLikeResponse } from '../models/ApiResponseListArtworkLikeResponse';
import type { ApiResponseListArtworkMediaResponse } from '../models/ApiResponseListArtworkMediaResponse';
import type { ApiResponseListArtworkResponse } from '../models/ApiResponseListArtworkResponse';
import type { AttachArtworkMediaRequest } from '../models/AttachArtworkMediaRequest';
import type { CommentArtworkRequest } from '../models/CommentArtworkRequest';
import type { CommercializeArtworkRequest } from '../models/CommercializeArtworkRequest';
import type { CreateArtworkRequest } from '../models/CreateArtworkRequest';
import type { InvoiceArtworkSaleRequest } from '../models/InvoiceArtworkSaleRequest';
import type { SellArtworkRequest } from '../models/SellArtworkRequest';
import type { UpdateArtworkRequest } from '../models/UpdateArtworkRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ArtworkControllerService {
    /**
     * @param organizationId
     * @param artistProfileId
     * @returns ApiResponseListArtworkResponse OK
     * @throws ApiError
     */
    public static listArtworks(
        organizationId?: string,
        artistProfileId?: string,
    ): CancelablePromise<ApiResponseListArtworkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks',
            query: {
                'organizationId': organizationId,
                'artistProfileId': artistProfileId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static createArtwork(
        requestBody: CreateArtworkRequest,
    ): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static sellArtwork(
        artworkId: string,
        requestBody: SellArtworkRequest,
    ): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/sell',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static confirmArtworkSale(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/sale/confirm',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static publishArtwork(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/publish',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseListArtworkMediaResponse OK
     * @throws ApiError
     */
    public static listArtworkMedia(
        artworkId: string,
    ): CancelablePromise<ApiResponseListArtworkMediaResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/media',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkMediaResponse OK
     * @throws ApiError
     */
    public static attachArtworkMedia(
        artworkId: string,
        requestBody: AttachArtworkMediaRequest,
    ): CancelablePromise<ApiResponseArtworkMediaResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/media',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseListArtworkLikeResponse OK
     * @throws ApiError
     */
    public static listArtworkLikes(
        artworkId: string,
    ): CancelablePromise<ApiResponseListArtworkLikeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/likes',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkLikeResponse OK
     * @throws ApiError
     */
    public static likeArtwork(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkLikeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/likes',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static invoiceArtworkSale(
        artworkId: string,
        requestBody: InvoiceArtworkSaleRequest,
    ): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/invoice',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static postArtworkInvoice(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/invoice/post',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkProductLinkResponse OK
     * @throws ApiError
     */
    public static commercializeArtwork(
        artworkId: string,
        requestBody: CommercializeArtworkRequest,
    ): CancelablePromise<ApiResponseArtworkProductLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/commercialize',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseListArtworkCommentResponse OK
     * @throws ApiError
     */
    public static listArtworkComments(
        artworkId: string,
    ): CancelablePromise<ApiResponseListArtworkCommentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/comments',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkCommentResponse OK
     * @throws ApiError
     */
    public static commentArtwork(
        artworkId: string,
        requestBody: CommentArtworkRequest,
    ): CancelablePromise<ApiResponseArtworkCommentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/comments',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static getArtwork(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @param requestBody
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static updateArtwork(
        artworkId: string,
        requestBody: UpdateArtworkRequest,
    ): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/yowpainter/artworks/{artworkId}',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkSaleLink(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/sale-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkProductLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkProductLink(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkProductLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/product-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @param artworkId
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkInvoiceLink(
        artworkId: string,
    ): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/invoice-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
}
