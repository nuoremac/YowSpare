/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type EditorApplicationCreateDTO = {
    /**
     * Domaines visés
     */
    domains?: Array<string>;
    /**
     * Lien web de preuve de compétence
     */
    proofUrl?: string;
    /**
     * Motivation du candidat
     */
    motivation?: string;
    /**
     * Email du candidat (renseigné par le BFF)
     */
    applicantEmail?: string;
    /**
     * Nom du candidat (renseigné par le BFF)
     */
    applicantName?: string;
};

