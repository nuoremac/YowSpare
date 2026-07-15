/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddCheckToDepositRequest } from '../models/AddCheckToDepositRequest';
import type { ApiResponseCheckDepositResponse } from '../models/ApiResponseCheckDepositResponse';
import type { ApiResponseListCheckDepositResponse } from '../models/ApiResponseListCheckDepositResponse';
import type { CreateCheckDepositRequest } from '../models/CreateCheckDepositRequest';
import type { ReasonRequest } from '../models/ReasonRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CheckDepositControllerService {
    /**
     * @param bankAccountId
     * @returns ApiResponseListCheckDepositResponse OK
     * @throws ApiError
     */
    public static listByBankAccount1(
        bankAccountId: string,
    ): CancelablePromise<ApiResponseListCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/check-deposits',
            query: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static create19(
        requestBody: CreateCheckDepositRequest,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/check-deposits',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param depositId
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static validate4(
        depositId: string,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/check-deposits/{depositId}/validate',
            path: {
                'depositId': depositId,
            },
        });
    }
    /**
     * @param depositId
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static submit3(
        depositId: string,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/check-deposits/{depositId}/submit',
            path: {
                'depositId': depositId,
            },
        });
    }
    /**
     * @param depositId
     * @param requestBody
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static reject3(
        depositId: string,
        requestBody: ReasonRequest,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/check-deposits/{depositId}/reject',
            path: {
                'depositId': depositId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param depositId
     * @param requestBody
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static addCheck(
        depositId: string,
        requestBody: AddCheckToDepositRequest,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/check-deposits/{depositId}/checks',
            path: {
                'depositId': depositId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param depositId
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static getCheckDeposit(
        depositId: string,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/check-deposits/{depositId}',
            path: {
                'depositId': depositId,
            },
        });
    }
    /**
     * @param depositId
     * @param checkId
     * @returns ApiResponseCheckDepositResponse OK
     * @throws ApiError
     */
    public static removeCheck(
        depositId: string,
        checkId: string,
    ): CancelablePromise<ApiResponseCheckDepositResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/treasury/check-deposits/{depositId}/checks/{checkId}',
            path: {
                'depositId': depositId,
                'checkId': checkId,
            },
        });
    }
}
