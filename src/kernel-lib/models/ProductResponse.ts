/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SaleSize } from './SaleSize';
export type ProductResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    sku?: string;
    name?: string;
    familyCode?: string;
    categoryCode?: string;
    variantLabel?: string;
    barcode?: string;
    description?: string;
    minStockLevel?: number;
    maxStockLevel?: number;
    unitPrice?: number;
    currency?: string;
    status?: string;
    cost?: number;
    photo?: string;
    uom?: string;
    quantity?: number;
    allowedSaleSizes?: Array<SaleSize>;
    createdAt?: string;
    updatedAt?: string;
};

