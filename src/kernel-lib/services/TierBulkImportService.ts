/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TierImportResult } from '../models/TierImportResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierBulkImportService {
    /**
     * Importer des tiers depuis un fichier CSV ou XLSX
     * Crée en masse des tiers visibles sur les API commerciales (/api/customers, etc.).
     * @param type Type de tiers à créer
     * @param organizationId Organisation cible (sinon contexte courant)
     * @param formData
     * @returns TierImportResult Import terminé (même si certaines lignes ont échoué)
     * @throws ApiError
     */
    public static importTiers(
        type: 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT',
        organizationId?: string,
        formData?: {
            file: Blob;
        },
    ): CancelablePromise<TierImportResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/import',
            query: {
                'organizationId': organizationId,
                'type': type,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Télécharger un modèle CSV vide
     * Retourne un fichier CSV avec les en-têtes correspondant au type de tiers choisi.
     * @param type Type de tiers
     * @returns any Template CSV
     * @throws ApiError
     */
    public static downloadTemplate(
        type: 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT',
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/import/template',
            query: {
                'type': type,
            },
        });
    }
}
