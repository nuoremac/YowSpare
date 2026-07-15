/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationDelivery = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    recipientUserId?: string;
    recipientAddress?: string;
    channel?: NotificationDelivery.channel;
    templateCode?: string;
    subject?: string;
    body?: string;
    variables?: Record<string, any>;
    metadata?: Record<string, string>;
    status?: NotificationDelivery.status;
    providerType?: string;
    providerMessageId?: string;
    errorMessage?: string;
    requestedAt?: string;
    sentAt?: string;
};
export namespace NotificationDelivery {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
    export enum status {
        PENDING = 'PENDING',
        QUEUED = 'QUEUED',
        SENT = 'SENT',
        FAILED = 'FAILED',
        CANCELLED = 'CANCELLED',
    }
}

