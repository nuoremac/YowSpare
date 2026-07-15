/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAuditPage } from '../models/ApiResponseAuditPage';
import type { ApiResponseIntegrityReport } from '../models/ApiResponseIntegrityReport';
import type { ApiResponseListSystemAuditResponse } from '../models/ApiResponseListSystemAuditResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SystemAuditControllerService {
    /**
     * @param limit
     * @returns ApiResponseListSystemAuditResponse OK
     * @throws ApiError
     */
    public static getOrganizationActivity(
        limit: number = 50,
    ): CancelablePromise<ApiResponseListSystemAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/organization',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @param action
     * @param actorUserId
     * @param from
     * @param to
     * @param page
     * @param size
     * @param organizationId
     * @returns ApiResponseAuditPage OK
     * @throws ApiError
     */
    public static searchOrganizationActivity(
        action?: string,
        actorUserId?: string,
        from?: string,
        to?: string,
        page?: number,
        size: number = 50,
        organizationId?: string,
    ): CancelablePromise<ApiResponseAuditPage> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/organization/search',
            query: {
                'action': action,
                'actorUserId': actorUserId,
                'from': from,
                'to': to,
                'page': page,
                'size': size,
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param limit
     * @returns ApiResponseListSystemAuditResponse OK
     * @throws ApiError
     */
    public static getMyActivity(
        limit: number = 50,
    ): CancelablePromise<ApiResponseListSystemAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/me',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @param from
     * @param to
     * @param maxScan
     * @param organizationId
     * @returns ApiResponseIntegrityReport OK
     * @throws ApiError
     */
    public static verifyIntegrity(
        from?: string,
        to?: string,
        maxScan: number = 1000,
        organizationId?: string,
    ): CancelablePromise<ApiResponseIntegrityReport> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/integrity-check',
            query: {
                'from': from,
                'to': to,
                'maxScan': maxScan,
                'organizationId': organizationId,
            },
        });
    }
}
