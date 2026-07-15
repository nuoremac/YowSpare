/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type JoinRequest = {
    requestId?: string;
    groupId?: string;
    userId?: string;
    status?: JoinRequest.status;
    createdAt?: string;
    updatedAt?: string;
};
export namespace JoinRequest {
    export enum status {
        PENDING = 'PENDING',
        APPROVED = 'APPROVED',
        REJECTED = 'REJECTED',
    }
}

