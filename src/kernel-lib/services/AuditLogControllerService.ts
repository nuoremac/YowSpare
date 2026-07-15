/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListAuditLogResponse } from '../models/ApiResponseListAuditLogResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuditLogControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListAuditLogResponse OK
     * @throws ApiError
     */
    public static listByOrganization7(
        organizationId: string,
    ): CancelablePromise<ApiResponseListAuditLogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/audit-logs',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param entityId
     * @param entityType
     * @returns ApiResponseListAuditLogResponse OK
     * @throws ApiError
     */
    public static listByEntity(
        entityId: string,
        entityType: string,
    ): CancelablePromise<ApiResponseListAuditLogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/audit-logs/entity',
            query: {
                'entityId': entityId,
                'entityType': entityType,
            },
        });
    }
}
