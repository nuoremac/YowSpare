/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseInteger } from '../models/ApiResponseInteger';
import type { ApiResponseLeaveResponse } from '../models/ApiResponseLeaveResponse';
import type { ApiResponseListLeaveResponse } from '../models/ApiResponseListLeaveResponse';
import type { RejectLeaveRequest } from '../models/RejectLeaveRequest';
import type { SubmitLeaveRequest } from '../models/SubmitLeaveRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LeaveControllerService {
    /**
     * @param leaveRequestId
     * @param requestBody
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static rejectLeave(
        leaveRequestId: string,
        requestBody: RejectLeaveRequest,
    ): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/reject',
            path: {
                'leaveRequestId': leaveRequestId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param leaveRequestId
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static cancelLeave(
        leaveRequestId: string,
    ): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/cancel',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @param leaveRequestId
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static approveLeave(
        leaveRequestId: string,
    ): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/approve',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListLeaveResponse OK
     * @throws ApiError
     */
    public static listOrganizationLeaves(
        organizationId: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static submitLeave(
        requestBody: SubmitLeaveRequest,
    ): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/leaves',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseInteger OK
     * @throws ApiError
     */
    public static runAccrual(): CancelablePromise<ApiResponseInteger> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/leaves/accrual/run',
        });
    }
    /**
     * @param leaveRequestId
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static getLeaveRequest(
        leaveRequestId: string,
    ): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/{leaveRequestId}',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListLeaveResponse OK
     * @throws ApiError
     */
    public static listPendingLeaves(
        organizationId: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/pending',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListLeaveResponse OK
     * @throws ApiError
     */
    public static listLeavesByEmployee(
        employeeId: string,
    ): CancelablePromise<ApiResponseListLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}
