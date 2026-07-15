/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type DocumentAnalysisResponse = {
    documentType: string;
    documentNumber?: string;
    issuingCountry: string;
    holderName: string;
    dateOfBirth?: string;
    issueDate?: string;
    expirationDate?: string;
    isValid: boolean;
    validationMessage?: string;
    confidenceScore?: number;
    hasUncertainty?: boolean;
    additionalFields?: Record<string, string>;
    rawExtractedText?: string;
};

