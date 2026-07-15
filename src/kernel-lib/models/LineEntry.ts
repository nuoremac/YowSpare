/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LineEntry = {
    operationDate: string;
    valueDate?: string;
    label: string;
    amount: number;
    direction: LineEntry.direction;
    referenceCode?: string;
};
export namespace LineEntry {
    export enum direction {
        CREDIT = 'CREDIT',
        DEBIT = 'DEBIT',
    }
}

