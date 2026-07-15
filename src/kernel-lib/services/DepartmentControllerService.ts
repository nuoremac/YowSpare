/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDepartmentMemberResponse } from '../models/ApiResponseDepartmentMemberResponse';
import type { ApiResponseDepartmentResponse } from '../models/ApiResponseDepartmentResponse';
import type { ApiResponseListDepartmentMemberResponse } from '../models/ApiResponseListDepartmentMemberResponse';
import type { ApiResponseListDepartmentResponse } from '../models/ApiResponseListDepartmentResponse';
import type { CreateDepartmentMemberRequest } from '../models/CreateDepartmentMemberRequest';
import type { CreateDepartmentRequest } from '../models/CreateDepartmentRequest';
import type { UpdateDepartmentRequest } from '../models/UpdateDepartmentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DepartmentControllerService {
    /**
     * @param agencyId
     * @param active
     * @returns ApiResponseListDepartmentResponse OK
     * @throws ApiError
     */
    public static list27(
        agencyId?: string,
        active?: boolean,
    ): CancelablePromise<ApiResponseListDepartmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/departments',
            query: {
                'agencyId': agencyId,
                'active': active,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseDepartmentResponse OK
     * @throws ApiError
     */
    public static create25(
        requestBody: CreateDepartmentRequest,
    ): CancelablePromise<ApiResponseDepartmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/departments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseListDepartmentMemberResponse OK
     * @throws ApiError
     */
    public static listMembers(
        id: string,
    ): CancelablePromise<ApiResponseListDepartmentMemberResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/spare/departments/{id}/members',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseDepartmentMemberResponse OK
     * @throws ApiError
     */
    public static addMember(
        id: string,
        requestBody: CreateDepartmentMemberRequest,
    ): CancelablePromise<ApiResponseDepartmentMemberResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/spare/departments/{id}/members',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static delete11(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/spare/departments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseDepartmentResponse OK
     * @throws ApiError
     */
    public static update16(
        id: string,
        requestBody: UpdateDepartmentRequest,
    ): CancelablePromise<ApiResponseDepartmentResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/spare/departments/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param userId
     * @returns any OK
     * @throws ApiError
     */
    public static removeMember(
        id: string,
        userId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/spare/departments/{id}/members/{userId}',
            path: {
                'id': id,
                'userId': userId,
            },
        });
    }
}
