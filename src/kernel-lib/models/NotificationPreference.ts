/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationPreference = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    userId?: string;
    channel?: NotificationPreference.channel;
    enabled?: boolean;
    locale?: string;
    updatedAt?: string;
};
export namespace NotificationPreference {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

