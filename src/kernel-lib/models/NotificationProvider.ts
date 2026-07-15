/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationProvider = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    channel?: NotificationProvider.channel;
    type?: NotificationProvider.type;
    name?: string;
    defaultProvider?: boolean;
    active?: boolean;
    configurationJson?: string;
    createdAt?: string;
    updatedAt?: string;
};
export namespace NotificationProvider {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
    export enum type {
        SMTP = 'SMTP',
        TWILIO = 'TWILIO',
        META_WHATSAPP = 'META_WHATSAPP',
        FIREBASE = 'FIREBASE',
        WEBSOCKET = 'WEBSOCKET',
        CUSTOM = 'CUSTOM',
    }
}

