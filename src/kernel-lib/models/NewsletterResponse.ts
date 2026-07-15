/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CategorieResponse } from './CategorieResponse';
export type NewsletterResponse = {
    id?: string;
    titre?: string;
    description?: string;
    authorId?: string;
    authorNom?: string;
    authorPrenom?: string;
    statut?: NewsletterResponse.statut;
    coverId?: string;
    categories?: Array<CategorieResponse>;
    createdAt?: string;
};
export namespace NewsletterResponse {
    export enum statut {
        PENDING = 'PENDING',
        APPROVED = 'APPROVED',
        REJECTED = 'REJECTED',
    }
}

