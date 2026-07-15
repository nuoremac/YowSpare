/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListTimesheetResponse } from '../models/ApiResponseListTimesheetResponse';
import type { ApiResponseTimesheetResponse } from '../models/ApiResponseTimesheetResponse';
import type { CreateTimesheetRequest } from '../models/CreateTimesheetRequest';
import type { RejectTimesheetRequest } from '../models/RejectTimesheetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TimesheetControllerService {
    /**
     * @param timesheetId
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static validateTimesheet(
        timesheetId: string,
    ): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/timesheets/{timesheetId}/validate',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @param timesheetId
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static submitTimesheet(
        timesheetId: string,
    ): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/timesheets/{timesheetId}/submit',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @param timesheetId
     * @param requestBody
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static rejectTimesheet(
        timesheetId: string,
        requestBody: RejectTimesheetRequest,
    ): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/timesheets/{timesheetId}/reject',
            path: {
                'timesheetId': timesheetId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param periode
     * @returns ApiResponseListTimesheetResponse OK
     * @throws ApiError
     */
    public static listByOrganization1(
        organizationId: string,
        periode: string,
    ): CancelablePromise<ApiResponseListTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets',
            query: {
                'organizationId': organizationId,
                'periode': periode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static createTimesheet(
        requestBody: CreateTimesheetRequest,
    ): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/timesheets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param timesheetId
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static getTimesheet(
        timesheetId: string,
    ): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets/{timesheetId}',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @param employeeId
     * @param periode
     * @returns ApiResponseListTimesheetResponse OK
     * @throws ApiError
     */
    public static listByEmployee(
        employeeId: string,
        periode: string,
    ): CancelablePromise<ApiResponseListTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
            query: {
                'periode': periode,
            },
        });
    }
}
