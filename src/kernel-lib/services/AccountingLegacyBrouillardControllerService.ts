/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBrouillardComptableDto } from '../models/ApiResponseBrouillardComptableDto';
import type { ApiResponseListBrouillardComptableDto } from '../models/ApiResponseListBrouillardComptableDto';
import type { BrouillardRejectionRequest } from '../models/BrouillardRejectionRequest';
import type { BrouillardValidationRequest } from '../models/BrouillardValidationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingLegacyBrouillardControllerService {
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseBrouillardComptableDto OK
     * @throws ApiError
     */
    public static validateBrouillard(
        id: string,
        requestBody?: BrouillardValidationRequest,
    ): CancelablePromise<ApiResponseBrouillardComptableDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/brouillards/{id}/validate',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns ApiResponseBrouillardComptableDto OK
     * @throws ApiError
     */
    public static rejectBrouillard(
        id: string,
        requestBody: BrouillardRejectionRequest,
    ): CancelablePromise<ApiResponseBrouillardComptableDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/brouillards/{id}/reject',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param formData
     * @returns ApiResponseBrouillardComptableDto OK
     * @throws ApiError
     */
    public static uploadBrouillard(
        formData?: {
            file: Blob;
        },
    ): CancelablePromise<ApiResponseBrouillardComptableDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/brouillards/upload',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param statut
     * @param type
     * @param page
     * @param size
     * @returns ApiResponseListBrouillardComptableDto OK
     * @throws ApiError
     */
    public static listBrouillards(
        statut?: 'BROUILLON' | 'EN_ATTENTE_VALIDATION' | 'VALIDE' | 'REJETE',
        type?: 'FACTURE_CLIENT' | 'FACTURE_FOURNISSEUR' | 'MOUVEMENT_STOCK' | 'MOUVEMENT_CAISSE' | 'OPERATION_BANCAIRE' | 'AUTRE',
        page?: number,
        size: number = 20,
    ): CancelablePromise<ApiResponseListBrouillardComptableDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/brouillards',
            query: {
                'statut': statut,
                'type': type,
                'page': page,
                'size': size,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseBrouillardComptableDto OK
     * @throws ApiError
     */
    public static getBrouillard(
        id: string,
    ): CancelablePromise<ApiResponseBrouillardComptableDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/brouillards/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteBrouillard(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/brouillards/{id}',
            path: {
                'id': id,
            },
        });
    }
}
