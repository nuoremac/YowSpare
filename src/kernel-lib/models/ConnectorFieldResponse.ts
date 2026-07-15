/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ConnectorFieldResponse = {
    id?: string;
    connectorTypeId?: string;
    fieldName?: string;
    fieldLabel?: string;
    fieldType?: ConnectorFieldResponse.fieldType;
    required?: boolean;
    displayOrder?: number;
};
export namespace ConnectorFieldResponse {
    export enum fieldType {
        STRING = 'STRING',
        SECRET = 'SECRET',
        URL = 'URL',
        INTEGER = 'INTEGER',
    }
}

