/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponse } from '../models/ApiResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ObservabilityControllerService {
    /**
     * @returns ApiResponse OK
     * @throws ApiError
     */
    public static runtime(): CancelablePromise<ApiResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/observability/runtime',
        });
    }
    /**
     * @param tenantId
     * @param domainType
     * @param limit
     * @returns ApiResponse OK
     * @throws ApiError
     */
    public static listProjections(
        tenantId: string,
        domainType?: string,
        limit: number = 100,
    ): CancelablePromise<ApiResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/observability/projections',
            query: {
                'tenantId': tenantId,
                'domainType': domainType,
                'limit': limit,
            },
        });
    }
    /**
     * @param tenantId
     * @returns ApiResponse OK
     * @throws ApiError
     */
    public static summarizeProjections(
        tenantId: string,
    ): CancelablePromise<ApiResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/observability/projections/summary',
            query: {
                'tenantId': tenantId,
            },
        });
    }
    /**
     * @param tenantId
     * @returns ApiResponse OK
     * @throws ApiError
     */
    public static summarizeOutbox(
        tenantId: string,
    ): CancelablePromise<ApiResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/observability/outbox/summary',
            query: {
                'tenantId': tenantId,
            },
        });
    }
    /**
     * @param tenantId
     * @param status
     * @param limit
     * @returns ApiResponse OK
     * @throws ApiError
     */
    public static listOutboxEvents(
        tenantId: string,
        status?: string,
        limit: number = 100,
    ): CancelablePromise<ApiResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/observability/outbox/events',
            query: {
                'tenantId': tenantId,
                'status': status,
                'limit': limit,
            },
        });
    }
}
