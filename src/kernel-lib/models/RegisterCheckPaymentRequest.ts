/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RegisterCheckPaymentRequest = {
    organizationId: string;
    bankAccountId: string;
    checkType?: RegisterCheckPaymentRequest.checkType;
    checkNumber?: string;
    amount: number;
    currency?: string;
    partnerName?: string;
    partnerId?: string;
    issueDate?: string;
    dueDate?: string;
    receiptDate?: string;
    issuerBank?: string;
    imageUrl?: string;
    description?: string;
    checkbookId?: string;
};
export namespace RegisterCheckPaymentRequest {
    export enum checkType {
        ISSUED = 'ISSUED',
        RECEIVED = 'RECEIVED',
    }
}

