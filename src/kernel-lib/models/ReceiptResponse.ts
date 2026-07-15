/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LineItemResponse } from './LineItemResponse';
export type ReceiptResponse = {
    id?: string;
    receiptNumber?: string;
    poId?: string;
    poNumber?: string;
    agencyId?: string;
    supplierName?: string;
    status?: string;
    stockPosted?: boolean;
    receivedAt?: string;
    note?: string;
    lines?: Array<LineItemResponse>;
};

