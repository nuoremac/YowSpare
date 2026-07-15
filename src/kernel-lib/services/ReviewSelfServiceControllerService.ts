/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseReviewResponse } from '../models/ApiResponseReviewResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReviewSelfServiceControllerService {
    /**
     * @param reviewId
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static acknowledgeMyReview(
        reviewId: string,
    ): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/reviews/me/{reviewId}/acknowledge',
            path: {
                'reviewId': reviewId,
            },
        });
    }
}
