/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListMaterialRequestResponse } from '../models/ApiResponseListMaterialRequestResponse';
import type { ApiResponseMaterialRequestResponse } from '../models/ApiResponseMaterialRequestResponse';
import type { CloseMaterialRequestRequest } from '../models/CloseMaterialRequestRequest';
import type { CreateMaterialRequestRequest } from '../models/CreateMaterialRequestRequest';
import type { MaterialActionRequest } from '../models/MaterialActionRequest';
import type { RejectMaterialRequestRequest } from '../models/RejectMaterialRequestRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MaterialRequestControllerService {
    /**
     * @param agencyId
     * @param departmentId
     * @param status
     * @returns ApiResponseListMaterialRequestResponse OK
     * @throws ApiError
     */
    public static list26(
        agencyId?: string,
        departmentId?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/material-requests',
            query: {
                'agencyId': agencyId,
                'departmentId': departmentId,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static create24(
        requestBody: CreateMaterialRequestRequest,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static registerReturn(
        id: string,
        requestBody: MaterialActionRequest,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests/{id}/return',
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
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static reject5(
        id: string,
        requestBody?: RejectMaterialRequestRequest,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests/{id}/reject',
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
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static issue1(
        id: string,
        requestBody: MaterialActionRequest,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests/{id}/issue',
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
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static close2(
        id: string,
        requestBody?: CloseMaterialRequestRequest,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests/{id}/close',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseMaterialRequestResponse OK
     * @throws ApiError
     */
    public static approve3(
        id: string,
    ): CancelablePromise<ApiResponseMaterialRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/material-requests/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
}
