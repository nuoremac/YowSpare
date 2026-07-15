/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseArtistProfileResponse } from '../models/ApiResponseArtistProfileResponse';
import type { CreateArtistProfileRequest } from '../models/CreateArtistProfileRequest';
import type { UpdateArtistProfileRequest } from '../models/UpdateArtistProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ArtistProfileControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseArtistProfileResponse OK
     * @throws ApiError
     */
    public static createArtistProfile(
        requestBody: CreateArtistProfileRequest,
    ): CancelablePromise<ApiResponseArtistProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artists',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param artistProfileId
     * @returns ApiResponseArtistProfileResponse OK
     * @throws ApiError
     */
    public static getArtistProfile(
        artistProfileId: string,
    ): CancelablePromise<ApiResponseArtistProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artists/{artistProfileId}',
            path: {
                'artistProfileId': artistProfileId,
            },
        });
    }
    /**
     * @param artistProfileId
     * @param requestBody
     * @returns ApiResponseArtistProfileResponse OK
     * @throws ApiError
     */
    public static updateArtistProfile(
        artistProfileId: string,
        requestBody: UpdateArtistProfileRequest,
    ): CancelablePromise<ApiResponseArtistProfileResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/yowpainter/artists/{artistProfileId}',
            path: {
                'artistProfileId': artistProfileId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param slug
     * @returns ApiResponseArtistProfileResponse OK
     * @throws ApiError
     */
    public static getArtistProfileBySlug(
        slug: string,
    ): CancelablePromise<ApiResponseArtistProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artists/by-slug/{slug}',
            path: {
                'slug': slug,
            },
        });
    }
}
