/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreatePayElementRequest = {
    code?: string;
    label?: string;
    category?: string;
    method?: string;
    baseReference?: string;
    rate?: number;
    ceiling?: number;
    floor?: number;
    exemptionThreshold?: number;
    flatAmount?: number;
    bracketTableCode?: string;
    lookupTableCode?: string;
    taxable?: boolean;
    socialContributable?: boolean;
    countryCode?: string;
    displayOrder?: number;
    effectiveFrom?: string;
    effectiveTo?: string;
};

