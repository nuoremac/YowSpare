/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PodcastCreateDTO = {
    /**
     * Titre du podcast
     */
    title: string;
    /**
     * ID de l'auteur
     */
    authorId: string;
    /**
     * ID de l'organisation
     */
    tenantId: string;
    description: string;
    /**
     * Liste des tags associés
     */
    tags: Array<string>;
    /**
     * Transcription de l'audio
     */
    transcript: string;
    /**
     * Le nom du domaine
     */
    domain: string;
    /**
     * categorie
     */
    categories?: Array<string>;
    /**
     * Tags libres saisis par l'auteur (hors taxonomie curée)
     */
    freeTags?: Array<string>;
    /**
     * Catégories libres saisies par l'auteur (hors taxonomie curée)
     */
    freeCategories?: Array<string>;
    /**
     * Domaine libre saisi par l'auteur quand domain = NONE
     */
    customDomain?: string;
};

