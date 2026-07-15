/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseInvoiceResponse } from '../models/ApiResponseInvoiceResponse';
import type { ApiResponseListInvoiceResponse } from '../models/ApiResponseListInvoiceResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateInvoiceRequest } from '../models/CreateInvoiceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingControllerService {
    /**
     * @param invoiceId
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static postInvoice(
        invoiceId: string,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/{invoiceId}/validate',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param invoiceId
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static postInvoice1(
        invoiceId: string,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/{invoiceId}/post',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListInvoiceResponse OK
     * @throws ApiError
     */
    public static listInvoices(
        organizationId: string,
    ): CancelablePromise<ApiResponseListInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/invoices',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static createInvoice(
        requestBody: CreateInvoiceRequest,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param orderId
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static createInvoiceFromSalesOrder(
        orderId: string,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/from-orders/{orderId}',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @param invoiceId
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static getInvoice(
        invoiceId: string,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param invoiceId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteInvoice(
        invoiceId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param invoiceId
     * @param requestBody
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static updateInvoice(
        invoiceId: string,
        requestBody: CreateInvoiceRequest,
    ): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
