/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SaveProviderRequest = {
    channel: SaveProviderRequest.channel;
    type: SaveProviderRequest.type;
    name: string;
    defaultProvider?: boolean;
    active?: boolean;
    configurationJson?: string;
};
export namespace SaveProviderRequest {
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

