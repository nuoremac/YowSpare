/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SaveReminderRequest = {
    templateCode: string;
    channel: SaveReminderRequest.channel;
    recipientUserId?: string;
    recipientAddress?: string;
    dueAt: string;
    active?: boolean;
    variables?: Record<string, any>;
    metadata?: Record<string, string>;
};
export namespace SaveReminderRequest {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

