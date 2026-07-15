/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CourseCreateDto = {
    /**
     * Titre du blog
     */
    title: string;
    /**
     * Description du blog
     */
    description: string;
    /**
     * ID de l'auteur du blog
     */
    authorId: string;
    /**
     * ID de l'organisation
     */
    tenantId: string;
    /**
     * Domaine du blog
     */
    domain: string;
    /**
     * Contenu HTML rendu du blog
     */
    content: string;
    /**
     * Contenu brut de l'éditeur (JSON TipTap)
     */
    rawContent?: string;
    /**
     * Liste des tags curés associés
     */
    tags?: Array<string>;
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
    /**
     * Temps de lecture estimé en minutes
     */
    readingTime: number;
    /**
     * categorie
     */
    categories: Array<string>;
    /**
     * formateur
     */
    trainerName: string;
    /**
     * duration
     */
    duration: string;
    /**
     * level
     */
    level: string;
};

