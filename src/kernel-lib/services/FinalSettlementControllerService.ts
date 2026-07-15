/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseFinalSettlementResponse } from '../models/ApiResponseFinalSettlementResponse';
import type { ApiResponseListFinalSettlementResponse } from '../models/ApiResponseListFinalSettlementResponse';
import type { CalculateRequest } from '../models/CalculateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FinalSettlementControllerService {
    /**
     * @param id
     * @returns ApiResponseFinalSettlementResponse OK
     * @throws ApiError
     */
    public static pay(
        id: string,
    ): CancelablePromise<ApiResponseFinalSettlementResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/payroll/final-settlements/{id}/pay',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param employeeId
     * @param organizationId
     * @returns ApiResponseListFinalSettlementResponse OK
     * @throws ApiError
     */
    public static list15(
        employeeId?: string,
        organizationId?: string,
    ): CancelablePromise<ApiResponseListFinalSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/final-settlements',
            query: {
                'employeeId': employeeId,
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseFinalSettlementResponse OK
     * @throws ApiError
     */
    public static calculate1(
        requestBody: CalculateRequest,
    ): CancelablePromise<ApiResponseFinalSettlementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payroll/final-settlements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns ApiResponseFinalSettlementResponse OK
     * @throws ApiError
     */
    public static get14(
        id: string,
    ): CancelablePromise<ApiResponseFinalSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/final-settlements/{id}',
            path: {
                'id': id,
            },
        });
    }
}
