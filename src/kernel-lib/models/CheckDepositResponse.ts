/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CheckDepositItemResponse } from './CheckDepositItemResponse';
export type CheckDepositResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    bankAccountId?: string;
    reference?: string;
    depositDate?: string;
    status?: string;
    totalAmount?: number;
    checkCount?: number;
    cashedDate?: string;
    bankTransactionId?: string;
    submittedAt?: string;
    validatedAt?: string;
    rejectedAt?: string;
    rejectionReason?: string;
    items?: Array<CheckDepositItemResponse>;
};

