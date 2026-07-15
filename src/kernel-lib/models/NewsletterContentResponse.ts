/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CategorieResponse } from './CategorieResponse';
export type NewsletterContentResponse = {
    id?: string;
    newsletterId?: string;
    newsletterTitre?: string;
    titre?: string;
    contenu?: string;
    statut?: NewsletterContentResponse.statut;
    coverId?: string;
    authorId?: string;
    categories?: Array<CategorieResponse>;
    createdAt?: string;
    publishedAt?: string;
};
export namespace NewsletterContentResponse {
    export enum statut {
        DRAFT = 'DRAFT',
        PUBLISHED = 'PUBLISHED',
        SUBMITTED = 'SUBMITTED',
        REJECTED = 'REJECTED',
        APPROVED = 'APPROVED',
        ORG_APPROVED = 'ORG_APPROVED',
    }
}

