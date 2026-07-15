/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseClientApplicationPlanResponse } from '../models/ApiResponseClientApplicationPlanResponse';
import type { ApiResponseClientApplicationResponse } from '../models/ApiResponseClientApplicationResponse';
import type { ApiResponseListClientApplicationPlanResponse } from '../models/ApiResponseListClientApplicationPlanResponse';
import type { ApiResponseListClientApplicationResponse } from '../models/ApiResponseListClientApplicationResponse';
import type { ApiResponseMyClientApplicationResponse } from '../models/ApiResponseMyClientApplicationResponse';
import type { ApiResponseProvisionedClientApplicationResponse } from '../models/ApiResponseProvisionedClientApplicationResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateClientApplicationRequest } from '../models/CreateClientApplicationRequest';
import type { RotateClientApplicationSecretRequest } from '../models/RotateClientApplicationSecretRequest';
import type { SaveClientApplicationPlanRequest } from '../models/SaveClientApplicationPlanRequest';
import type { UpdateClientApplicationRequest } from '../models/UpdateClientApplicationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ClientApplicationControllerService {
    /**
     * @returns ApiResponseListClientApplicationResponse OK
     * @throws ApiError
     */
    public static list34(): CancelablePromise<ApiResponseListClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/client-applications',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseProvisionedClientApplicationResponse OK
     * @throws ApiError
     */
    public static create36(
        requestBody: CreateClientApplicationRequest,
    ): CancelablePromise<ApiResponseProvisionedClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param clientApplicationId
     * @param requestBody
     * @returns ApiResponseProvisionedClientApplicationResponse OK
     * @throws ApiError
     */
    public static rotateSecret(
        clientApplicationId: string,
        requestBody?: RotateClientApplicationSecretRequest,
    ): CancelablePromise<ApiResponseProvisionedClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/{clientApplicationId}/rotate-secret',
            path: {
                'clientApplicationId': clientApplicationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param clientApplicationId
     * @returns ApiResponseClientApplicationResponse OK
     * @throws ApiError
     */
    public static revoke(
        clientApplicationId: string,
    ): CancelablePromise<ApiResponseClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/{clientApplicationId}/revoke',
            path: {
                'clientApplicationId': clientApplicationId,
            },
        });
    }
    /**
     * @returns ApiResponseListClientApplicationPlanResponse OK
     * @throws ApiError
     */
    public static listPlans(): CancelablePromise<ApiResponseListClientApplicationPlanResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/client-applications/plans',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseClientApplicationPlanResponse OK
     * @throws ApiError
     */
    public static createPlan(
        requestBody: SaveClientApplicationPlanRequest,
    ): CancelablePromise<ApiResponseClientApplicationPlanResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/plans',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param clientApplicationId
     * @param requestBody
     * @returns ApiResponseClientApplicationResponse OK
     * @throws ApiError
     */
    public static update21(
        clientApplicationId: string,
        requestBody: UpdateClientApplicationRequest,
    ): CancelablePromise<ApiResponseClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/client-applications/{clientApplicationId}',
            path: {
                'clientApplicationId': clientApplicationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param planCode
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deletePlan1(
        planCode: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/client-applications/plans/{planCode}',
            path: {
                'planCode': planCode,
            },
        });
    }
    /**
     * @param planCode
     * @param requestBody
     * @returns ApiResponseClientApplicationPlanResponse OK
     * @throws ApiError
     */
    public static updatePlan(
        planCode: string,
        requestBody: SaveClientApplicationPlanRequest,
    ): CancelablePromise<ApiResponseClientApplicationPlanResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/client-applications/plans/{planCode}',
            path: {
                'planCode': planCode,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseMyClientApplicationResponse OK
     * @throws ApiError
     */
    public static me(): CancelablePromise<ApiResponseMyClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/client-applications/me',
        });
    }
}
