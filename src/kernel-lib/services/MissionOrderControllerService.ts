/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AmendMissionOrderRequest } from '../models/AmendMissionOrderRequest';
import type { ApiResponseListMissionOrderResponse } from '../models/ApiResponseListMissionOrderResponse';
import type { ApiResponseMissionOrderResponse } from '../models/ApiResponseMissionOrderResponse';
import type { CreateMissionOrderRequest } from '../models/CreateMissionOrderRequest';
import type { DeclineMissionOrderRequest } from '../models/DeclineMissionOrderRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MissionOrderControllerService {
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static startMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/start',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static issueMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/issue',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static declineMissionOrder(
        id: string,
        requestBody: DeclineMissionOrderRequest,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/decline',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static completeMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/complete',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static cancelMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/cancel',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static acceptMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/accept',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @param status
     * @returns ApiResponseListMissionOrderResponse OK
     * @throws ApiError
     */
    public static listMissionOrders(
        employeeId?: string,
        organizationId?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static createMissionOrder(
        requestBody: CreateMissionOrderRequest,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/mission-orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static amendMissionOrder(
        id: string,
        requestBody: AmendMissionOrderRequest,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/mission-orders/{id}/amend',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static getMissionOrder(
        id: string,
    ): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListMissionOrderResponse OK
     * @throws ApiError
     */
    public static listPendingAcceptance(
        organizationId: string,
    ): CancelablePromise<ApiResponseListMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders/pending-acceptance',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListMissionOrderResponse OK
     * @throws ApiError
     */
    public static listDeclined(
        organizationId: string,
    ): CancelablePromise<ApiResponseListMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders/declined',
            query: {
                'organizationId': organizationId,
            },
        });
    }
}
