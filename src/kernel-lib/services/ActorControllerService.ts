/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseActorResponse } from '../models/ApiResponseActorResponse';
import type { ApiResponseBusinessActorResponse } from '../models/ApiResponseBusinessActorResponse';
import type { BusinessActorRequest } from '../models/BusinessActorRequest';
import type { CreateActorRequest } from '../models/CreateActorRequest';
import type { UpdateActorRequest } from '../models/UpdateActorRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ActorControllerService {
    /**
     * @param actorId
     * @param requestBody
     * @returns ApiResponseActorResponse OK
     * @throws ApiError
     */
    public static updateActor(
        actorId: string,
        requestBody: UpdateActorRequest,
    ): CancelablePromise<ApiResponseActorResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/actors/{actorId}',
            path: {
                'actorId': actorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static getMyBusinessActorProfile(): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/me',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static updateMyBusinessActorProfile(
        requestBody: BusinessActorRequest,
    ): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/actors/me',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseActorResponse OK
     * @throws ApiError
     */
    public static createActor(
        requestBody: CreateActorRequest,
    ): CancelablePromise<ApiResponseActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static onboardBusinessActor(
        requestBody: BusinessActorRequest,
    ): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/onboarding',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static reactivateMyBusinessActorProfile(): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/me/reactivate',
        });
    }
}
