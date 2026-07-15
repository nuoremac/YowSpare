/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierBulkExportService {
    /**
     * Exporter des tiers en CSV
     * Retourne un CSV avec les mêmes colonnes que le modèle d'import.
     * @param organizationId
     * @param type Type de tiers
     * @returns string OK
     * @throws ApiError
     */
    public static exportTiers(
        organizationId: string,
        type: 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT',
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/export',
            query: {
                'organizationId': organizationId,
                'type': type,
            },
        });
    }
}
