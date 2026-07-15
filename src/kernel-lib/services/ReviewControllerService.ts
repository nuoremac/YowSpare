/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddObjectiveRequest } from '../models/AddObjectiveRequest';
import type { ApiResponseListObjectiveResponse } from '../models/ApiResponseListObjectiveResponse';
import type { ApiResponseListReviewResponse } from '../models/ApiResponseListReviewResponse';
import type { ApiResponseObjectiveResponse } from '../models/ApiResponseObjectiveResponse';
import type { ApiResponseReviewResponse } from '../models/ApiResponseReviewResponse';
import type { CreateReviewRequest } from '../models/CreateReviewRequest';
import type { EvaluateObjectiveRequest } from '../models/EvaluateObjectiveRequest';
import type { SubmitReviewRequest } from '../models/SubmitReviewRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReviewControllerService {
    /**
     * @param reviewId
     * @param requestBody
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static submitReview(
        reviewId: string,
        requestBody: SubmitReviewRequest,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/reviews/{reviewId}/submit',
            path: {
                'reviewId': reviewId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param reviewId
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static finalizeReview(
        reviewId: string,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/reviews/{reviewId}/finalize',
            path: {
                'reviewId': reviewId,
            },
        });
    }
    /**
     * @param reviewId
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static acknowledgeReview(
        reviewId: string,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/reviews/{reviewId}/acknowledge',
            path: {
                'reviewId': reviewId,
            },
        });
    }
    /**
     * @param objectiveId
     * @param requestBody
     * @returns ApiResponseObjectiveResponse OK
     * @throws ApiError
     */
    public static evaluateObjective(
        objectiveId: string,
        requestBody: EvaluateObjectiveRequest,
    ): CancelablePromise<ApiResponseObjectiveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/reviews/objectives/{objectiveId}/evaluate',
            path: {
                'objectiveId': objectiveId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param periode
     * @returns ApiResponseListReviewResponse OK
     * @throws ApiError
     */
    public static listByOrganizationAndPeriode(
        organizationId: string,
        periode: string,
    ): CancelablePromise<ApiResponseListReviewResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/reviews',
            query: {
                'organizationId': organizationId,
                'periode': periode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static createReview(
        requestBody: CreateReviewRequest,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/reviews',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param reviewId
     * @returns ApiResponseListObjectiveResponse OK
     * @throws ApiError
     */
    public static listObjectives(
        reviewId: string,
    ): CancelablePromise<ApiResponseListObjectiveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/reviews/{reviewId}/objectives',
            path: {
                'reviewId': reviewId,
            },
        });
    }
    /**
     * @param reviewId
     * @param requestBody
     * @returns ApiResponseObjectiveResponse OK
     * @throws ApiError
     */
    public static addObjective(
        reviewId: string,
        requestBody: AddObjectiveRequest,
    ): CancelablePromise<ApiResponseObjectiveResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/reviews/{reviewId}/objectives',
            path: {
                'reviewId': reviewId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param reviewId
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static getReview(
        reviewId: string,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/reviews/{reviewId}',
            path: {
                'reviewId': reviewId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListReviewResponse OK
     * @throws ApiError
     */
    public static listByEmployee2(
        employeeId: string,
    ): CancelablePromise<ApiResponseListReviewResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/reviews/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}
