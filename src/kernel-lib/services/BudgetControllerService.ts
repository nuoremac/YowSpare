/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Budget } from '../models/Budget';
import type { BudgetVsRealise } from '../models/BudgetVsRealise';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BudgetControllerService {
    /**
     * @param id
     * @returns Budget OK
     * @throws ApiError
     */
    public static findById1(
        id: string,
    ): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns Budget OK
     * @throws ApiError
     */
    public static update13(
        id: string,
        requestBody: Budget,
    ): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/budgets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static delete8(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/budgets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param requestBody
     * @returns Budget OK
     * @throws ApiError
     */
    public static create38(
        requestBody: Budget,
    ): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/budgets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param periodeId
     * @returns Budget OK
     * @throws ApiError
     */
    public static findByPeriode(
        periodeId: string,
    ): CancelablePromise<Array<Budget>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/periode/{periodeId}',
            path: {
                'periodeId': periodeId,
            },
        });
    }
    /**
     * @param exerciceId
     * @returns Budget OK
     * @throws ApiError
     */
    public static findByExercice(
        exerciceId: string,
    ): CancelablePromise<Array<Budget>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/exercice/{exerciceId}',
            path: {
                'exerciceId': exerciceId,
            },
        });
    }
    /**
     * @param exerciceId
     * @returns BudgetVsRealise OK
     * @throws ApiError
     */
    public static getBudgetVsRealise(
        exerciceId: string,
    ): CancelablePromise<BudgetVsRealise> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/exercice/{exerciceId}/vs-realise',
            path: {
                'exerciceId': exerciceId,
            },
        });
    }
}
