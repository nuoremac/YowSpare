/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateActionRequest } from '../models/CreateActionRequest';
import type { CrmAction } from '../models/CrmAction';
import type { UpdateActionRequest } from '../models/UpdateActionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CrmActionsService {
    /**
     * Lister les actions — par tiers ou par utilisateur assigné
     * @param entityId
     * @param entityType
     * @param assignedTo
     * @param status
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static list21(
        entityId?: string,
        entityType?: string,
        assignedTo?: string,
        status?: string,
    ): CancelablePromise<Array<CrmAction>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actions',
            query: {
                'entityId': entityId,
                'entityType': entityType,
                'assignedTo': assignedTo,
                'status': status,
            },
        });
    }
    /**
     * Créer une action CRM
     * @param requestBody
     * @returns CrmAction Created
     * @throws ApiError
     */
    public static create18(
        requestBody: CreateActionRequest,
    ): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/actions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Détail d'une action
     * @param id
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static findById2(
        id: string,
    ): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Supprimer une action
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static delete9(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Modifier une action (statut, date, note…)
     * @param id
     * @param requestBody
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static update14(
        id: string,
        requestBody: UpdateActionRequest,
    ): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
