/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TransactionTypeResponse = {
    id?: string;
    tenantId?: string;
    code?: string;
    label?: string;
    inbound?: boolean;
    category?: TransactionTypeResponse.category;
    description?: string;
    active?: boolean;
};
export namespace TransactionTypeResponse {
    export enum category {
        BANK = 'BANK',
        CASH = 'CASH',
        CHECK = 'CHECK',
        OTHER = 'OTHER',
    }
}

