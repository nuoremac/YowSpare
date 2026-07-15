/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PublicOrganizationBrandingResponse } from '../models/PublicOrganizationBrandingResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PublicOrganizationBrandingControllerService {
    /**
     * @param organizationId
     * @param tenantId
     * @returns PublicOrganizationBrandingResponse OK
     * @throws ApiError
     */
    public static branding(
        organizationId: string,
        tenantId: string,
    ): CancelablePromise<PublicOrganizationBrandingResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/public/organizations/{organizationId}/branding',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'tenantId': tenantId,
            },
        });
    }
}
