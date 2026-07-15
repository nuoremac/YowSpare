/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseEnrollmentResponse } from '../models/ApiResponseEnrollmentResponse';
import type { ApiResponseListEnrollmentResponse } from '../models/ApiResponseListEnrollmentResponse';
import type { ApiResponseListTrainingRequestResponse } from '../models/ApiResponseListTrainingRequestResponse';
import type { ApiResponseListTrainingResponse } from '../models/ApiResponseListTrainingResponse';
import type { ApiResponseTrainingRequestResponse } from '../models/ApiResponseTrainingRequestResponse';
import type { ApiResponseTrainingResponse } from '../models/ApiResponseTrainingResponse';
import type { CompleteEnrollmentRequest } from '../models/CompleteEnrollmentRequest';
import type { EnrollRequest } from '../models/EnrollRequest';
import type { PlanTrainingRequest } from '../models/PlanTrainingRequest';
import type { RejectTrainingRequestRequest } from '../models/RejectTrainingRequestRequest';
import type { TrainingRequestRequest } from '../models/TrainingRequestRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TrainingControllerService {
    /**
     * @param trainingId
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static startTraining(
        trainingId: string,
    ): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/start',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @param trainingId
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static completeTraining(
        trainingId: string,
    ): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/complete',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @param trainingId
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static cancelTraining(
        trainingId: string,
    ): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/cancel',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @param requestId
     * @param requestBody
     * @returns ApiResponseTrainingRequestResponse OK
     * @throws ApiError
     */
    public static rejectTrainingRequest(
        requestId: string,
        requestBody: RejectTrainingRequestRequest,
    ): CancelablePromise<ApiResponseTrainingRequestResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/requests/{requestId}/reject',
            path: {
                'requestId': requestId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestId
     * @returns ApiResponseTrainingRequestResponse OK
     * @throws ApiError
     */
    public static cancelTrainingRequest(
        requestId: string,
    ): CancelablePromise<ApiResponseTrainingRequestResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/requests/{requestId}/cancel',
            path: {
                'requestId': requestId,
            },
        });
    }
    /**
     * @param requestId
     * @returns ApiResponseTrainingRequestResponse OK
     * @throws ApiError
     */
    public static approveTrainingRequest(
        requestId: string,
    ): CancelablePromise<ApiResponseTrainingRequestResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/requests/{requestId}/approve',
            path: {
                'requestId': requestId,
            },
        });
    }
    /**
     * @param enrollmentId
     * @param requestBody
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static completeEnrollment(
        enrollmentId: string,
        requestBody: CompleteEnrollmentRequest,
    ): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/enrollments/{enrollmentId}/complete',
            path: {
                'enrollmentId': enrollmentId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param enrollmentId
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static cancelEnrollment(
        enrollmentId: string,
    ): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/enrollments/{enrollmentId}/cancel',
            path: {
                'enrollmentId': enrollmentId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListTrainingResponse OK
     * @throws ApiError
     */
    public static listByOrganization(
        organizationId: string,
    ): CancelablePromise<ApiResponseListTrainingResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static planTraining(
        requestBody: PlanTrainingRequest,
    ): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/trainings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param trainingId
     * @returns ApiResponseListEnrollmentResponse OK
     * @throws ApiError
     */
    public static listEnrollmentsByTraining(
        trainingId: string,
    ): CancelablePromise<ApiResponseListEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/{trainingId}/enrollments',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @param trainingId
     * @param requestBody
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static enrollEmployee(
        trainingId: string,
        requestBody: EnrollRequest,
    ): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/trainings/{trainingId}/enrollments',
            path: {
                'trainingId': trainingId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @param status
     * @returns ApiResponseListTrainingRequestResponse OK
     * @throws ApiError
     */
    public static listTrainingRequests(
        employeeId?: string,
        organizationId?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListTrainingRequestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/requests',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTrainingRequestResponse OK
     * @throws ApiError
     */
    public static requestTraining(
        requestBody: TrainingRequestRequest,
    ): CancelablePromise<ApiResponseTrainingRequestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/trainings/requests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param trainingId
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static getTraining(
        trainingId: string,
    ): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/{trainingId}',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListEnrollmentResponse OK
     * @throws ApiError
     */
    public static listEnrollmentsByEmployee(
        employeeId: string,
    ): CancelablePromise<ApiResponseListEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/enrollments/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}
