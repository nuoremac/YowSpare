/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LineItemResponse } from './LineItemResponse';
export type PurchaseOrderResponse = {
    id?: string;
    poNumber?: string;
    supplierId?: string;
    supplierName?: string;
    supplierAddress?: string;
    status?: string;
    notes?: string;
    lines?: Array<LineItemResponse>;
    totalHt?: number;
    totalTva?: number;
    totalTtc?: number;
    retenueAir?: number;
    retenueIr?: number;
    netAPayer?: number;
};

