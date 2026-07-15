/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CommentDTO = {
    /**
     * Le contenu du commentaire
     */
    content: string;
    /**
     * L'ID de l'utilisateur ayant rédigé le commentaire
     */
    commentByUser: string;
    /**
     * Le nom d'affichage de l'auteur (dénormalisé à la création)
     */
    commentByName?: string;
    /**
     * L'ID de l'entité à laquelle le commentaire est lié
     */
    entityId: string;
    /**
     * Le type de l'entité auquel le commentaire est lié
     */
    entityType: CommentDTO.entityType;
};
export namespace CommentDTO {
    /**
     * Le type de l'entité auquel le commentaire est lié
     */
    export enum entityType {
        BLOG = 'BLOG',
        PODCAST = 'PODCAST',
        COMMENT = 'COMMENT',
        FORUM = 'FORUM',
        DRIVER = 'DRIVER',
        AUTHOR = 'AUTHOR',
        APPLICATION = 'APPLICATION',
        ORGANISATION = 'ORGANISATION',
    }
}

