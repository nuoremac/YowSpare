/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SendNotificationRequest = {
    recipientUserId?: string;
    recipientAddress?: string;
    channel: SendNotificationRequest.channel;
    templateCode?: string;
    subject?: string;
    body: string;
    variables?: Record<string, any>;
    metadata?: Record<string, string>;
};
export namespace SendNotificationRequest {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

