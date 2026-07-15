/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SaveTemplateRequest = {
    code: string;
    channel: SaveTemplateRequest.channel;
    locale?: string;
    subjectTemplate?: string;
    bodyTemplate: string;
    active?: boolean;
};
export namespace SaveTemplateRequest {
    export enum channel {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        WHATSAPP = 'WHATSAPP',
        PUSH = 'PUSH',
        WEBSOCKET = 'WEBSOCKET',
    }
}

