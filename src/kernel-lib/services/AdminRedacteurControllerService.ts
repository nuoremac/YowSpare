/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApprovalRequest } from '../models/ApprovalRequest';
import type { RedacteurRequestResponse } from '../models/RedacteurRequestResponse';
import type { RejectionRequest } from '../models/RejectionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdminRedacteurControllerService {
    /**
     * @param id
     * @param requestBody
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static rejectRequest(
        id: string,
        requestBody: RejectionRequest,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/admin/redacteurs/requests/{id}/reject',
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
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static approveRequest(
        id: string,
        requestBody: ApprovalRequest,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/admin/redacteurs/requests/{id}/approve',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param status
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static getAllRequests(
        status?: 'PENDING' | 'APPROVED' | 'REJECTED',
    ): CancelablePromise<Array<RedacteurRequestResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/admin/redacteurs/requests',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @param id
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static getRequest(
        id: string,
    ): CancelablePromise<RedacteurRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/admin/redacteurs/requests/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param page
     * @param size
     * @returns RedacteurRequestResponse OK
     * @throws ApiError
     */
    public static getPendingRequests1(
        page?: number,
        size?: number,
    ): CancelablePromise<Array<RedacteurRequestResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/admin/redacteurs/pending',
            query: {
                'page': page,
                'size': size,
            },
        });
    }
    /**
     * @returns number OK
     * @throws ApiError
     */
    public static countPendingRequests(): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/newsletter/admin/redacteurs/pending/count',
        });
    }
}
