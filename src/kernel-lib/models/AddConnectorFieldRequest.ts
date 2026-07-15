/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AddConnectorFieldRequest = {
    fieldName: string;
    fieldLabel: string;
    fieldType: AddConnectorFieldRequest.fieldType;
    required?: boolean;
    displayOrder?: number;
};
export namespace AddConnectorFieldRequest {
    export enum fieldType {
        STRING = 'STRING',
        SECRET = 'SECRET',
        URL = 'URL',
        INTEGER = 'INTEGER',
    }
}

