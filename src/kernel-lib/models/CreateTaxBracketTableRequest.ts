/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BracketLine } from './BracketLine';
export type CreateTaxBracketTableRequest = {
    code?: string;
    label?: string;
    countryCode?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    brackets?: Array<BracketLine>;
};

