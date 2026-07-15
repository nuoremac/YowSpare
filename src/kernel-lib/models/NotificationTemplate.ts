/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationTemplate = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    code?: string;
    channel?: NotificationTemplate.channel;
    locale?: string;
    subjectTemplate?: string;
    bodyTemplate?: string;
    active?: boolean;
    createdAt?: string;
    updatedAt?: string;
};
export namespace NotificationTemplate {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

