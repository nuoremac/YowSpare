/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CheckbookResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    bankAccountId?: string;
    prefix?: string;
    type?: string;
    isSystem?: boolean;
    startNumber?: number;
    endNumber?: number;
    currentNumber?: number;
    availableChecks?: number;
    usedCount?: number;
    totalCapacity?: number;
    status?: string;
    issuedAt?: string;
    closedAt?: string;
};

