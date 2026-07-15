/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListWorkflowRequestResponse } from '../models/ApiResponseListWorkflowRequestResponse';
import type { ApiResponseWorkflowRequestResponse } from '../models/ApiResponseWorkflowRequestResponse';
import type { CreateWorkflowRequest } from '../models/CreateWorkflowRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WorkflowRequestControllerService {
    /**
     * @param status
     * @param type
     * @returns ApiResponseListWorkflowRequestResponse OK
     * @throws ApiError
     */
    public static list23(
        status?: string,
        type?: string,
    ): CancelablePromise<ApiResponseListWorkflowRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/workflow/requests',
            query: {
                'status': status,
                'type': type,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseWorkflowRequestResponse OK
     * @throws ApiError
     */
    public static create21(
        requestBody: CreateWorkflowRequest,
    ): CancelablePromise<ApiResponseWorkflowRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/workflow/requests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseWorkflowRequestResponse OK
     * @throws ApiError
     */
    public static reject4(
        id: string,
    ): CancelablePromise<ApiResponseWorkflowRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/workflow/requests/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseWorkflowRequestResponse OK
     * @throws ApiError
     */
    public static approve2(
        id: string,
    ): CancelablePromise<ApiResponseWorkflowRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/workflow/requests/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
}
