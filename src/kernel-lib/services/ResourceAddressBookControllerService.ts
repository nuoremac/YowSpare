/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAddressResponse } from '../models/ApiResponseAddressResponse';
import type { ApiResponseContactResponse } from '../models/ApiResponseContactResponse';
import type { ApiResponseListAddressResponse } from '../models/ApiResponseListAddressResponse';
import type { ApiResponseListContactResponse } from '../models/ApiResponseListContactResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { NestedAddressRequest } from '../models/NestedAddressRequest';
import type { NestedContactRequest } from '../models/NestedContactRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ResourceAddressBookControllerService {
    /**
     * @param resourceId
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listContacts1(
        resourceId: string,
    ): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/contacts',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createContact1(
        resourceId: string,
        requestBody: NestedContactRequest,
    ): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/contacts',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listAddresses1(
        resourceId: string,
    ): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/addresses',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createAddress1(
        resourceId: string,
        requestBody: NestedAddressRequest,
    ): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/addresses',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @param contactId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteContact1(
        resourceId: string,
        contactId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/resources/{resourceId}/contacts/{contactId}',
            path: {
                'resourceId': resourceId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @param resourceId
     * @param addressId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAddress1(
        resourceId: string,
        addressId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/resources/{resourceId}/addresses/{addressId}',
            path: {
                'resourceId': resourceId,
                'addressId': addressId,
            },
        });
    }
}
