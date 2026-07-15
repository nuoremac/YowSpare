/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseEmployeeSkillResponse } from '../models/ApiResponseEmployeeSkillResponse';
import type { ApiResponseListEmployeeSkillResponse } from '../models/ApiResponseListEmployeeSkillResponse';
import type { ApiResponseListSkillResponse } from '../models/ApiResponseListSkillResponse';
import type { ApiResponseSkillResponse } from '../models/ApiResponseSkillResponse';
import type { CreateEmployeeSkillRequest } from '../models/CreateEmployeeSkillRequest';
import type { CreateSkillRequest } from '../models/CreateSkillRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SkillControllerService {
    /**
     * @returns ApiResponseListSkillResponse OK
     * @throws ApiError
     */
    public static listSkills(): CancelablePromise<ApiResponseListSkillResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/skills',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseSkillResponse OK
     * @throws ApiError
     */
    public static createSkill(
        requestBody: CreateSkillRequest,
    ): CancelablePromise<ApiResponseSkillResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/skills',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListEmployeeSkillResponse OK
     * @throws ApiError
     */
    public static listAllEmployeeSkills(
        organizationId: string,
    ): CancelablePromise<ApiResponseListEmployeeSkillResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/skills/employee-skills',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseEmployeeSkillResponse OK
     * @throws ApiError
     */
    public static createEmployeeSkill(
        requestBody: CreateEmployeeSkillRequest,
    ): CancelablePromise<ApiResponseEmployeeSkillResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/skills/employee-skills',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param skillId
     * @returns ApiResponseListEmployeeSkillResponse OK
     * @throws ApiError
     */
    public static listBySkill(
        skillId: string,
    ): CancelablePromise<ApiResponseListEmployeeSkillResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/skills/{skillId}/employee-skills',
            path: {
                'skillId': skillId,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseSkillResponse OK
     * @throws ApiError
     */
    public static getSkill(
        id: string,
    ): CancelablePromise<ApiResponseSkillResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/skills/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListEmployeeSkillResponse OK
     * @throws ApiError
     */
    public static listByEmployee1(
        employeeId: string,
    ): CancelablePromise<ApiResponseListEmployeeSkillResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/skills/employees/{employeeId}/skills',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}
