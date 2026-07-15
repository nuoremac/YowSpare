/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListTrainingBudgetResponse } from '../models/ApiResponseListTrainingBudgetResponse';
import type { ApiResponseTrainingBudgetResponse } from '../models/ApiResponseTrainingBudgetResponse';
import type { CreateTrainingBudgetRequest } from '../models/CreateTrainingBudgetRequest';
import type { MontantRequest } from '../models/MontantRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TrainingBudgetControllerService {
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseTrainingBudgetResponse OK
     * @throws ApiError
     */
    public static realiseBudget(
        id: string,
        requestBody: MontantRequest,
    ): CancelablePromise<ApiResponseTrainingBudgetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/training-budgets/{id}/realiser',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseTrainingBudgetResponse OK
     * @throws ApiError
     */
    public static engageBudget(
        id: string,
        requestBody: MontantRequest,
    ): CancelablePromise<ApiResponseTrainingBudgetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/training-budgets/{id}/engage',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param annee
     * @returns ApiResponseListTrainingBudgetResponse OK
     * @throws ApiError
     */
    public static listBudgets(
        organizationId: string,
        annee: number,
    ): CancelablePromise<ApiResponseListTrainingBudgetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/training-budgets',
            query: {
                'organizationId': organizationId,
                'annee': annee,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTrainingBudgetResponse OK
     * @throws ApiError
     */
    public static createBudget(
        requestBody: CreateTrainingBudgetRequest,
    ): CancelablePromise<ApiResponseTrainingBudgetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/training-budgets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseTrainingBudgetResponse OK
     * @throws ApiError
     */
    public static getBudget(
        id: string,
    ): CancelablePromise<ApiResponseTrainingBudgetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/training-budgets/{id}',
            path: {
                'id': id,
            },
        });
    }
}
