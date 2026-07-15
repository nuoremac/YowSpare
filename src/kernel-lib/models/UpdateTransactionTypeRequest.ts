/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateTransactionTypeRequest = {
    label: string;
    inbound?: boolean;
    category?: UpdateTransactionTypeRequest.category;
    description?: string;
};
export namespace UpdateTransactionTypeRequest {
    export enum category {
        BANK = 'BANK',
        CASH = 'CASH',
        CHECK = 'CHECK',
        OTHER = 'OTHER',
    }
}

