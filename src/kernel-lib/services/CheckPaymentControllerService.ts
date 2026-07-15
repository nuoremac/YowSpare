/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCheckPaymentResponse } from '../models/ApiResponseCheckPaymentResponse';
import type { ApiResponseListCheckPaymentResponse } from '../models/ApiResponseListCheckPaymentResponse';
import type { ReasonRequest } from '../models/ReasonRequest';
import type { RegisterCheckPaymentRequest } from '../models/RegisterCheckPaymentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CheckPaymentControllerService {
    /**
     * @param organizationId
     * @param bankAccountId
     * @returns ApiResponseListCheckPaymentResponse OK
     * @throws ApiError
     */
    public static listCheckPayments(
        organizationId: string,
        bankAccountId?: string,
    ): CancelablePromise<ApiResponseListCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/checks',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static register10(
        requestBody: RegisterCheckPaymentRequest,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param checkPaymentId
     * @param requestBody
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static reject2(
        checkPaymentId: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks/{checkPaymentId}/reject',
            path: {
                'checkPaymentId': checkPaymentId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param checkPaymentId
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static issue(
        checkPaymentId: string,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks/{checkPaymentId}/issue',
            path: {
                'checkPaymentId': checkPaymentId,
            },
        });
    }
    /**
     * @param checkPaymentId
     * @param depositId
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static deposit(
        checkPaymentId: string,
        depositId: string,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks/{checkPaymentId}/deposit',
            path: {
                'checkPaymentId': checkPaymentId,
            },
            query: {
                'depositId': depositId,
            },
        });
    }
    /**
     * @param checkPaymentId
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static cash(
        checkPaymentId: string,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks/{checkPaymentId}/cash',
            path: {
                'checkPaymentId': checkPaymentId,
            },
        });
    }
    /**
     * @param checkPaymentId
     * @param requestBody
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static cancel1(
        checkPaymentId: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/checks/{checkPaymentId}/cancel',
            path: {
                'checkPaymentId': checkPaymentId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param checkPaymentId
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static getCheckPayment(
        checkPaymentId: string,
    ): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/checks/{checkPaymentId}',
            path: {
                'checkPaymentId': checkPaymentId,
            },
        });
    }
}
