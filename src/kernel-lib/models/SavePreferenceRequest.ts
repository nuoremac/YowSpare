/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SavePreferenceRequest = {
    userId: string;
    channel: SavePreferenceRequest.channel;
    enabled?: boolean;
    locale?: string;
};
export namespace SavePreferenceRequest {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

