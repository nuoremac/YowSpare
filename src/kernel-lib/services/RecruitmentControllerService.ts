/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseApplicationResponse } from '../models/ApiResponseApplicationResponse';
import type { ApiResponseEmployeeResponse } from '../models/ApiResponseEmployeeResponse';
import type { ApiResponseInterviewResponse } from '../models/ApiResponseInterviewResponse';
import type { ApiResponseJobOfferResponse } from '../models/ApiResponseJobOfferResponse';
import type { ApiResponseListApplicationResponse } from '../models/ApiResponseListApplicationResponse';
import type { ApiResponseListInterviewResponse } from '../models/ApiResponseListInterviewResponse';
import type { ApiResponseListJobOfferResponse } from '../models/ApiResponseListJobOfferResponse';
import type { ApiResponseListOnboardingTaskResponse } from '../models/ApiResponseListOnboardingTaskResponse';
import type { ApiResponseOnboardingTaskResponse } from '../models/ApiResponseOnboardingTaskResponse';
import type { CompleteInterviewRequest } from '../models/CompleteInterviewRequest';
import type { ConvertApplicationRequest } from '../models/ConvertApplicationRequest';
import type { CreateApplicationRequest } from '../models/CreateApplicationRequest';
import type { CreateJobOfferRequest } from '../models/CreateJobOfferRequest';
import type { CreateOnboardingTaskRequest } from '../models/CreateOnboardingTaskRequest';
import type { ScheduleInterviewRequest } from '../models/ScheduleInterviewRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RecruitmentControllerService {
    /**
     * @param id
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static startOnboardingTask(
        id: string,
    ): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/onboarding-tasks/{id}/start',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static completeOnboardingTask(
        id: string,
    ): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/onboarding-tasks/{id}/complete',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static publishJobOffer(
        id: string,
    ): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/job-offers/{id}/publish',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static closeJobOffer(
        id: string,
    ): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/job-offers/{id}/close',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseInterviewResponse OK
     * @throws ApiError
     */
    public static completeInterview(
        id: string,
        requestBody: CompleteInterviewRequest,
    ): CancelablePromise<ApiResponseInterviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/interviews/{id}/complete',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static shortlistApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/shortlist',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static rejectApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static offerApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/offer',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static interviewApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/interview',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static hireApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/hire',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static createOnboardingTask(
        requestBody: CreateOnboardingTaskRequest,
    ): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/onboarding-tasks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListJobOfferResponse OK
     * @throws ApiError
     */
    public static listJobOffers(
        organizationId: string,
    ): CancelablePromise<ApiResponseListJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static createJobOffer(
        requestBody: CreateJobOfferRequest,
    ): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/job-offers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseInterviewResponse OK
     * @throws ApiError
     */
    public static scheduleInterview(
        requestBody: ScheduleInterviewRequest,
    ): CancelablePromise<ApiResponseInterviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/interviews',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static createApplication(
        requestBody: CreateApplicationRequest,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/applications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static convertApplicationToEmployee(
        id: string,
        requestBody: ConvertApplicationRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/applications/{id}/convert-to-employee',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static listOnboardingTasks(
        employeeId: string,
    ): CancelablePromise<ApiResponseListOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/onboarding-tasks/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param jobOfferId
     * @returns ApiResponseListApplicationResponse OK
     * @throws ApiError
     */
    public static listApplications(
        jobOfferId: string,
    ): CancelablePromise<ApiResponseListApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers/{jobOfferId}/applications',
            path: {
                'jobOfferId': jobOfferId,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static getJobOffer(
        id: string,
    ): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static getApplication(
        id: string,
    ): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/applications/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param applicationId
     * @returns ApiResponseListInterviewResponse OK
     * @throws ApiError
     */
    public static listInterviews(
        applicationId: string,
    ): CancelablePromise<ApiResponseListInterviewResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/applications/{applicationId}/interviews',
            path: {
                'applicationId': applicationId,
            },
        });
    }
}
