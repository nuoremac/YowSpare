/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateStatusRequest = {
    status: UpdateStatusRequest.status;
};
export namespace UpdateStatusRequest {
    export enum status {
        DRAFT = 'DRAFT',
        SENT = 'SENT',
        CONFIRMED = 'CONFIRMED',
        PARTIAL = 'PARTIAL',
        RECEIVED = 'RECEIVED',
        CANCELLED = 'CANCELLED',
    }
}

