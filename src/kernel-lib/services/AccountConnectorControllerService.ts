/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddConnectorFieldRequest } from '../models/AddConnectorFieldRequest';
import type { ApiResponseAccountConnectorTypeResponse } from '../models/ApiResponseAccountConnectorTypeResponse';
import type { ApiResponseConnectorFieldResponse } from '../models/ApiResponseConnectorFieldResponse';
import type { ApiResponseListAccountConnectorTypeResponse } from '../models/ApiResponseListAccountConnectorTypeResponse';
import type { ApiResponseListConnectorFieldResponse } from '../models/ApiResponseListConnectorFieldResponse';
import type { RegisterAccountConnectorTypeRequest } from '../models/RegisterAccountConnectorTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountConnectorControllerService {
    /**
     * @returns ApiResponseListAccountConnectorTypeResponse OK
     * @throws ApiError
     */
    public static listConnectorTypes(): CancelablePromise<ApiResponseListAccountConnectorTypeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-connectors',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseAccountConnectorTypeResponse OK
     * @throws ApiError
     */
    public static register14(
        requestBody: RegisterAccountConnectorTypeRequest,
    ): CancelablePromise<ApiResponseAccountConnectorTypeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/account-connectors',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param connectorTypeId
     * @returns ApiResponseListConnectorFieldResponse OK
     * @throws ApiError
     */
    public static listFields(
        connectorTypeId: string,
    ): CancelablePromise<ApiResponseListConnectorFieldResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/account-connectors/{connectorTypeId}/fields',
            path: {
                'connectorTypeId': connectorTypeId,
            },
        });
    }
    /**
     * @param connectorTypeId
     * @param requestBody
     * @returns ApiResponseConnectorFieldResponse OK
     * @throws ApiError
     */
    public static addField(
        connectorTypeId: string,
        requestBody: AddConnectorFieldRequest,
    ): CancelablePromise<ApiResponseConnectorFieldResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/account-connectors/{connectorTypeId}/fields',
            path: {
                'connectorTypeId': connectorTypeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
