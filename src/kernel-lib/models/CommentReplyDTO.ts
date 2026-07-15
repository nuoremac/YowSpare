/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * DTO représentant une réponse à un commentaire.
 */
export type CommentReplyDTO = {
    /**
     * Contenu de la réponse.
     */
    content: string;
    /**
     * Identifiant de l'utilisateur ayant posté la réponse.
     */
    replyByUserId: string;
    /**
     * Nom d'affichage de l'auteur de la réponse (dénormalisé à la création).
     */
    replyByName?: string;
    /**
     * Identifiant du commentaire auquel la réponse est associée.
     */
    commentId: string;
};

