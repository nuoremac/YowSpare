/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationReminder = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    templateCode?: string;
    channel?: NotificationReminder.channel;
    recipientUserId?: string;
    recipientAddress?: string;
    dueAt?: string;
    active?: boolean;
    variables?: Record<string, any>;
    metadata?: Record<string, string>;
    createdAt?: string;
    updatedAt?: string;
};
export namespace NotificationReminder {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

