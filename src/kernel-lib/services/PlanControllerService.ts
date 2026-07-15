/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPlanResponse } from '../models/ApiResponseListPlanResponse';
import type { ApiResponseListSubscriptionResponse } from '../models/ApiResponseListSubscriptionResponse';
import type { ApiResponsePlanResponse } from '../models/ApiResponsePlanResponse';
import type { ApiResponseSubscriptionResponse } from '../models/ApiResponseSubscriptionResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { PurchaseRequest } from '../models/PurchaseRequest';
import type { SavePlanRequest } from '../models/SavePlanRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PlanControllerService {
    /**
     * @param code
     * @returns ApiResponsePlanResponse OK
     * @throws ApiError
     */
    public static getPlan(
        code: string,
    ): CancelablePromise<ApiResponsePlanResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/plans/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @param code
     * @param requestBody
     * @returns ApiResponsePlanResponse OK
     * @throws ApiError
     */
    public static savePlan(
        code: string,
        requestBody: SavePlanRequest,
    ): CancelablePromise<ApiResponsePlanResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/plans/{code}',
            path: {
                'code': code,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param code
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deletePlan(
        code: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/plans/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @param code
     * @param requestBody
     * @returns ApiResponseSubscriptionResponse OK
     * @throws ApiError
     */
    public static purchase(
        code: string,
        requestBody?: PurchaseRequest,
    ): CancelablePromise<ApiResponseSubscriptionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/plans/{code}/purchase',
            path: {
                'code': code,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListPlanResponse OK
     * @throws ApiError
     */
    public static listPlans1(): CancelablePromise<ApiResponseListPlanResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/plans',
        });
    }
    /**
     * @returns ApiResponseListSubscriptionResponse OK
     * @throws ApiError
     */
    public static mySubscriptions(): CancelablePromise<ApiResponseListSubscriptionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/plans/subscriptions',
        });
    }
}
