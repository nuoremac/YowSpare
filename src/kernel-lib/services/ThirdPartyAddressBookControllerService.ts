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
export class ThirdPartyAddressBookControllerService {
    /**
     * @param thirdPartyId
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listContacts(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/third-parties/{thirdPartyId}/contacts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createContact(
        thirdPartyId: string,
        requestBody: NestedContactRequest,
    ): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/third-parties/{thirdPartyId}/contacts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listAddresses(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/third-parties/{thirdPartyId}/addresses',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createAddress(
        thirdPartyId: string,
        requestBody: NestedAddressRequest,
    ): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/third-parties/{thirdPartyId}/addresses',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @param contactId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteContact(
        thirdPartyId: string,
        contactId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/third-parties/{thirdPartyId}/contacts/{contactId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param addressId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAddress(
        thirdPartyId: string,
        addressId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/third-parties/{thirdPartyId}/addresses/{addressId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'addressId': addressId,
            },
        });
    }
}
