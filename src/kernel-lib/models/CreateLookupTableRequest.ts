/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EntryLine } from './EntryLine';
export type CreateLookupTableRequest = {
    code?: string;
    label?: string;
    countryCode?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    entries?: Array<EntryLine>;
};

