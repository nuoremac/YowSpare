/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreatePaymentRequest } from '../models/CreatePaymentRequest';
import type { PaymentView } from '../models/PaymentView';
import type { UpdatePaymentRequest } from '../models/UpdatePaymentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BillingLegacyPaymentsControllerService {
    /**
     * @param id
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static getById1(
        id: string,
    ): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static update11(
        id: string,
        requestBody: UpdatePaymentRequest,
    ): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/paiement/{id}',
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
    public static delete6(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/paiement/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static list29(): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement',
        });
    }
    /**
     * @param requestBody
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static create29(
        requestBody: CreatePaymentRequest,
    ): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/paiement',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param factureId
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static listByInvoice(
        factureId: string,
    ): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/facture/{factureId}',
            path: {
                'factureId': factureId,
            },
        });
    }
    /**
     * @param clientId
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static listByClient2(
        clientId: string,
    ): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/client/{clientId}',
            path: {
                'clientId': clientId,
            },
        });
    }
}
