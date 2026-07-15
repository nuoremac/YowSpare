/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AuditLogResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    module?: AuditLogResponse.module;
    action?: AuditLogResponse.action;
    entityType?: string;
    entityId?: string;
    userId?: string;
    newValue?: string;
    timestamp?: string;
    requestId?: string;
    metadata?: Record<string, any>;
};
export namespace AuditLogResponse {
    export enum module {
        BANK_ACCOUNT = 'BANK_ACCOUNT',
        BANK_STATEMENT = 'BANK_STATEMENT',
        BANK_TRANSACTION = 'BANK_TRANSACTION',
        TRANSACTION_TYPE = 'TRANSACTION_TYPE',
        ACCOUNT_TYPE = 'ACCOUNT_TYPE',
        BANK_CATEGORY = 'BANK_CATEGORY',
        CHECK_PAYMENT = 'CHECK_PAYMENT',
        CHECK_DEPOSIT = 'CHECK_DEPOSIT',
        CHECKBOOK = 'CHECKBOOK',
        STATEMENT_LINE = 'STATEMENT_LINE',
        RECONCILIATION = 'RECONCILIATION',
        INVOICE_SETTLEMENT = 'INVOICE_SETTLEMENT',
        ACCOUNT_CONNECTOR = 'ACCOUNT_CONNECTOR',
    }
    export enum action {
        CREATE = 'CREATE',
        UPDATE = 'UPDATE',
        DELETE = 'DELETE',
        VALIDATE = 'VALIDATE',
        CANCEL = 'CANCEL',
        CASH = 'CASH',
        DEPOSIT = 'DEPOSIT',
        REJECT = 'REJECT',
        IMPORT = 'IMPORT',
        CLOSE = 'CLOSE',
        RECONCILE = 'RECONCILE',
        AUTO_MATCH = 'AUTO_MATCH',
        MANUAL_MATCH = 'MANUAL_MATCH',
        UNMATCH = 'UNMATCH',
        ISSUE = 'ISSUE',
        LINK = 'LINK',
        UNLINK = 'UNLINK',
    }
}

