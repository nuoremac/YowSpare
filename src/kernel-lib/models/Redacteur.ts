/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Redacteur = {
    id?: string;
    userId?: string;
    nom?: string;
    prenom?: string;
    email?: string;
    status?: Redacteur.status;
    createdAt?: string;
    processedAt?: string;
    rejectionReason?: string;
    tenantId?: string;
};
export namespace Redacteur {
    export enum status {
        PENDING = 'PENDING',
        APPROVED = 'APPROVED',
        REJECTED = 'REJECTED',
    }
}

