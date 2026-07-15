/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListMaintenanceRecordResponse } from '../models/ApiResponseListMaintenanceRecordResponse';
import type { ApiResponseListMaterialResourceResponse } from '../models/ApiResponseListMaterialResourceResponse';
import type { ApiResponseListMaterialResourceSearchResponse } from '../models/ApiResponseListMaterialResourceSearchResponse';
import type { ApiResponseListResourceAssignmentResponse } from '../models/ApiResponseListResourceAssignmentResponse';
import type { ApiResponseListResourceLocationObservationResponse } from '../models/ApiResponseListResourceLocationObservationResponse';
import type { ApiResponseListResourceNetworkObservationResponse } from '../models/ApiResponseListResourceNetworkObservationResponse';
import type { ApiResponseListResourceReservationResponse } from '../models/ApiResponseListResourceReservationResponse';
import type { ApiResponseMaterialResourceResponse } from '../models/ApiResponseMaterialResourceResponse';
import type { ApiResponseResourceLocationObservationResponse } from '../models/ApiResponseResourceLocationObservationResponse';
import type { ApiResponseResourceNetworkObservationResponse } from '../models/ApiResponseResourceNetworkObservationResponse';
import type { AssignMaterialResourceRequest } from '../models/AssignMaterialResourceRequest';
import type { RecordLocationObservationRequest } from '../models/RecordLocationObservationRequest';
import type { RecordMaintenanceRequest } from '../models/RecordMaintenanceRequest';
import type { RecordNetworkObservationRequest } from '../models/RecordNetworkObservationRequest';
import type { RegisterMaterialResourceRequest } from '../models/RegisterMaterialResourceRequest';
import type { ReserveMaterialResourceRequest } from '../models/ReserveMaterialResourceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ResourceControllerService {
    /**
     * @param organizationId
     * @param agencyId
     * @param category
     * @param status
     * @returns ApiResponseListMaterialResourceResponse OK
     * @throws ApiError
     */
    public static listResources(
        organizationId: string,
        agencyId?: string,
        category?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static registerResource(
        requestBody: RegisterMaterialResourceRequest,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static unassignResource(
        resourceId: string,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/unassign',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListResourceReservationResponse OK
     * @throws ApiError
     */
    public static listReservations1(
        resourceId: string,
    ): CancelablePromise<ApiResponseListResourceReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/reservations',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static reserveResource(
        resourceId: string,
        requestBody: ReserveMaterialResourceRequest,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/reservations',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @param reservationId
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static releaseReservation(
        resourceId: string,
        reservationId: string,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/reservations/{reservationId}/release',
            path: {
                'resourceId': resourceId,
                'reservationId': reservationId,
            },
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListResourceNetworkObservationResponse OK
     * @throws ApiError
     */
    public static listNetworkObservations(
        resourceId: string,
    ): CancelablePromise<ApiResponseListResourceNetworkObservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/network-observations',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseResourceNetworkObservationResponse OK
     * @throws ApiError
     */
    public static recordNetworkObservation(
        resourceId: string,
        requestBody: RecordNetworkObservationRequest,
    ): CancelablePromise<ApiResponseResourceNetworkObservationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/network-observations',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListMaintenanceRecordResponse OK
     * @throws ApiError
     */
    public static listMaintenance(
        resourceId: string,
    ): CancelablePromise<ApiResponseListMaintenanceRecordResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/maintenance',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static recordMaintenance(
        resourceId: string,
        requestBody: RecordMaintenanceRequest,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/maintenance',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListResourceLocationObservationResponse OK
     * @throws ApiError
     */
    public static listLocationObservations(
        resourceId: string,
    ): CancelablePromise<ApiResponseListResourceLocationObservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/location-observations',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseResourceLocationObservationResponse OK
     * @throws ApiError
     */
    public static recordLocationObservation(
        resourceId: string,
        requestBody: RecordLocationObservationRequest,
    ): CancelablePromise<ApiResponseResourceLocationObservationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/location-observations',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static disposeResource(
        resourceId: string,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/dispose',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseListResourceAssignmentResponse OK
     * @throws ApiError
     */
    public static listAssignments1(
        resourceId: string,
    ): CancelablePromise<ApiResponseListResourceAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/assignments',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param resourceId
     * @param requestBody
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static assignResource(
        resourceId: string,
        requestBody: AssignMaterialResourceRequest,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/assignments',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param resourceId
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static getResource(
        resourceId: string,
    ): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @param organizationId
     * @param q
     * @param agencyId
     * @param category
     * @param status
     * @returns ApiResponseListMaterialResourceSearchResponse OK
     * @throws ApiError
     */
    public static searchResources(
        organizationId: string,
        q: string,
        agencyId?: string,
        category?: string,
        status?: string,
    ): CancelablePromise<ApiResponseListMaterialResourceSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/search',
            query: {
                'organizationId': organizationId,
                'q': q,
                'agencyId': agencyId,
                'category': category,
                'status': status,
            },
        });
    }
}
