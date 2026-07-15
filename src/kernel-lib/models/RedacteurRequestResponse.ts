/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RedacteurRequestResponse = {
    id?: string;
    userId?: string;
    email?: string;
    nom?: string;
    prenom?: string;
    status?: RedacteurRequestResponse.status;
    createdAt?: string;
    processedAt?: string;
    rejectionReason?: string;
};
export namespace RedacteurRequestResponse {
    export enum status {
        PENDING = 'PENDING',
        APPROVED = 'APPROVED',
        REJECTED = 'REJECTED',
    }
}

