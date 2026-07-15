/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAppBusinessSettingsResponse } from '../models/ApiResponseAppBusinessSettingsResponse';
import type { UpdateAppBusinessSettingsRequest } from '../models/UpdateAppBusinessSettingsRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GeneralOptionsControllerService {
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getGlobalOptions(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options/api/settings/global',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateGlobalOptions(
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options/api/settings/global',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getGlobalOptions1(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions/api/settings/global',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateGlobalOptions1(
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions/api/settings/global',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getGlobalOptions2(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/settings/global',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateGlobalOptions2(
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/settings/global',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getAgencyOptions(
        agencyId: string,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateAgencyOptions(
        agencyId: string,
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getAgencyOptions1(
        agencyId: string,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateAgencyOptions1(
        agencyId: string,
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getAgencyOptions2(
        agencyId: string,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param agencyId
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateAgencyOptions2(
        agencyId: string,
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getOptions(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateOptions(
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getOptions1(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateOptions1(
        requestBody: UpdateAppBusinessSettingsRequest,
    ): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
