/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RegisterTransactionTypeRequest = {
    code: string;
    label: string;
    inbound?: boolean;
    category?: RegisterTransactionTypeRequest.category;
    description?: string;
};
export namespace RegisterTransactionTypeRequest {
    export enum category {
        BANK = 'BANK',
        CASH = 'CASH',
        CHECK = 'CHECK',
        OTHER = 'OTHER',
    }
}

