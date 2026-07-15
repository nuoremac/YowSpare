/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseGarnishmentResponse } from '../models/ApiResponseGarnishmentResponse';
import type { ApiResponseListGarnishmentResponse } from '../models/ApiResponseListGarnishmentResponse';
import type { CreateRequest } from '../models/CreateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GarnishmentControllerService {
    /**
     * @param id
     * @returns ApiResponseGarnishmentResponse OK
     * @throws ApiError
     */
    public static suspend(
        id: string,
    ): CancelablePromise<ApiResponseGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/garnishments/{id}/suspend',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseGarnishmentResponse OK
     * @throws ApiError
     */
    public static resume(
        id: string,
    ): CancelablePromise<ApiResponseGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/garnishments/{id}/resume',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @returns ApiResponseListGarnishmentResponse OK
     * @throws ApiError
     */
    public static list14(
        employeeId?: string,
        organizationId?: string,
    ): CancelablePromise<ApiResponseListGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/garnishments',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseGarnishmentResponse OK
     * @throws ApiError
     */
    public static create12(
        requestBody: CreateRequest,
    ): CancelablePromise<ApiResponseGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/garnishments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseGarnishmentResponse OK
     * @throws ApiError
     */
    public static get13(
        id: string,
    ): CancelablePromise<ApiResponseGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/garnishments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseGarnishmentResponse OK
     * @throws ApiError
     */
    public static cancel3(
        id: string,
    ): CancelablePromise<ApiResponseGarnishmentResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/payroll/garnishments/{id}',
            path: {
                'id': id,
            },
        });
    }
}
