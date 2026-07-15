/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TierDocument } from '../models/TierDocument';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierDocumentsService {
    /**
     * Lister les documents d'un tiers
     * @param tierId
     * @returns TierDocument OK
     * @throws ApiError
     */
    public static listDocuments(
        tierId: string,
    ): CancelablePromise<Array<TierDocument>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/{tierId}/documents',
            path: {
                'tierId': tierId,
            },
        });
    }
    /**
     * Uploader un document pour un tiers
     * Attache un document justificatif (PDF, image, etc.) à la fiche du tiers.
     * @param tierId
     * @param xTenantId
     * @param documentType Type de document
     * @param xUserId
     * @param label Libellé optionnel
     * @param formData
     * @returns TierDocument Created
     * @throws ApiError
     */
    public static uploadDocument(
        tierId: string,
        xTenantId: string,
        documentType: 'REGISTRE_COMMERCE' | 'STATUTS' | 'CARTE_CONTRIBUABLE' | 'POUVOIR_SIGNATAIRE' | 'CONTRAT' | 'BILAN_FINANCIER' | 'IDENTIFICATION' | 'AUTRE',
        xUserId?: string,
        label?: string,
        formData?: {
            file: Blob;
        },
    ): CancelablePromise<TierDocument> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/{tierId}/documents',
            path: {
                'tierId': tierId,
            },
            headers: {
                'X-Tenant-Id': xTenantId,
                'X-User-Id': xUserId,
            },
            query: {
                'documentType': documentType,
                'label': label,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Supprimer un document
     * @param tierId
     * @param documentId
     * @returns void
     * @throws ApiError
     */
    public static deleteDocument(
        tierId: string,
        documentId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/tiers/{tierId}/documents/{documentId}',
            path: {
                'tierId': tierId,
                'documentId': documentId,
            },
        });
    }
}
