/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddEmergencyContactRequest } from '../models/AddEmergencyContactRequest';
import type { ApiResponseEmergencyContactResponse } from '../models/ApiResponseEmergencyContactResponse';
import type { ApiResponsePersonalInfoResponse } from '../models/ApiResponsePersonalInfoResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { UpdateEmergencyContactRequest } from '../models/UpdateEmergencyContactRequest';
import type { UpsertPersonalInfoRequest } from '../models/UpsertPersonalInfoRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeSelfServiceControllerService {
    /**
     * @param requestBody
     * @returns ApiResponsePersonalInfoResponse OK
     * @throws ApiError
     */
    public static upsertMyPersonalInfo(
        requestBody: UpsertPersonalInfoRequest,
    ): CancelablePromise<ApiResponsePersonalInfoResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/me/personal-info',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseEmergencyContactResponse OK
     * @throws ApiError
     */
    public static addMyEmergencyContact(
        requestBody: AddEmergencyContactRequest,
    ): CancelablePromise<ApiResponseEmergencyContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/me/emergency-contacts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param contactId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteMyEmergencyContact(
        contactId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/hrm/employees/me/emergency-contacts/{contactId}',
            path: {
                'contactId': contactId,
            },
        });
    }
    /**
     * @param contactId
     * @param requestBody
     * @returns ApiResponseEmergencyContactResponse OK
     * @throws ApiError
     */
    public static updateMyEmergencyContact(
        contactId: string,
        requestBody: UpdateEmergencyContactRequest,
    ): CancelablePromise<ApiResponseEmergencyContactResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/hrm/employees/me/emergency-contacts/{contactId}',
            path: {
                'contactId': contactId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
