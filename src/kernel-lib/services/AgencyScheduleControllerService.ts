/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyOpenStatusResponse } from '../models/ApiResponseAgencyOpenStatusResponse';
import type { ApiResponseAgencyScheduleResponse } from '../models/ApiResponseAgencyScheduleResponse';
import type { ApiResponseListOpeningHoursResponse } from '../models/ApiResponseListOpeningHoursResponse';
import type { ApiResponseOpeningHoursExceptionResponse } from '../models/ApiResponseOpeningHoursExceptionResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { OpeningHoursExceptionRequest } from '../models/OpeningHoursExceptionRequest';
import type { RegularOpeningHoursRequest } from '../models/RegularOpeningHoursRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AgencyScheduleControllerService {
    /**
     * @param agencyId
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseListOpeningHoursResponse OK
     * @throws ApiError
     */
    public static replaceRegularSchedule(
        agencyId: string,
        organizationId: string,
        requestBody: RegularOpeningHoursRequest,
    ): CancelablePromise<ApiResponseListOpeningHoursResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/agencies/{agencyId}/schedule/regular',
            path: {
                'agencyId': agencyId,
            },
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseOpeningHoursExceptionResponse OK
     * @throws ApiError
     */
    public static addException(
        agencyId: string,
        organizationId: string,
        requestBody: OpeningHoursExceptionRequest,
    ): CancelablePromise<ApiResponseOpeningHoursExceptionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/agencies/{agencyId}/schedule/exceptions',
            path: {
                'agencyId': agencyId,
            },
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param agencyId
     * @param organizationId
     * @returns ApiResponseAgencyScheduleResponse OK
     * @throws ApiError
     */
    public static getSchedule(
        agencyId: string,
        organizationId: string,
    ): CancelablePromise<ApiResponseAgencyScheduleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/schedule',
            path: {
                'agencyId': agencyId,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param agencyId
     * @param organizationId
     * @param at
     * @returns ApiResponseAgencyOpenStatusResponse OK
     * @throws ApiError
     */
    public static getStatus(
        agencyId: string,
        organizationId: string,
        at?: string,
    ): CancelablePromise<ApiResponseAgencyOpenStatusResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/schedule/status',
            path: {
                'agencyId': agencyId,
            },
            query: {
                'organizationId': organizationId,
                'at': at,
            },
        });
    }
    /**
     * @param exceptionId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static removeException(
        exceptionId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/agencies/{agencyId}/schedule/exceptions/{exceptionId}',
            path: {
                'exceptionId': exceptionId,
            },
        });
    }
}
