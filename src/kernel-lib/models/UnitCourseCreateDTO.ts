/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UnitCourseCreateDTO = {
    /**
     * Titre de l'unité (chapitre)
     */
    title: string;
    authorId: string;
    tenantId: string;
    /**
     * Description de l'unité
     */
    description?: string;
    /**
     * Domaine
     */
    domain: string;
    /**
     * Ordre du chapitre dans le cours
     */
    unit?: number;
    /**
     * Tags libres
     */
    freeTags?: Array<string>;
    /**
     * Catégories libres
     */
    freeCategories?: Array<string>;
    /**
     * Domaine libre saisi par l'auteur quand domain = NONE
     */
    customDomain?: string;
};

