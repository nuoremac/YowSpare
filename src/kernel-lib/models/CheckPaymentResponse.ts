/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CheckPaymentResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    bankAccountId?: string;
    checkType?: CheckPaymentResponse.checkType;
    checkNumber?: string;
    amount?: number;
    amountInWords?: string;
    currency?: string;
    partnerName?: string;
    partnerId?: string;
    status?: string;
    issueDate?: string;
    dueDate?: string;
    receiptDate?: string;
    issuerBank?: string;
    imageUrl?: string;
    description?: string;
    checkbookId?: string;
    bankTransactionId?: string;
    checkDepositId?: string;
    rejectionReason?: string;
    cancellationReason?: string;
};
export namespace CheckPaymentResponse {
    export enum checkType {
        ISSUED = 'ISSUED',
        RECEIVED = 'RECEIVED',
    }
}

