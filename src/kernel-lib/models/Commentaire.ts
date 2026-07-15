/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Commentaire = {
    commentaireId?: string;
    content?: string;
    authorId?: string;
    authorName?: string;
    creationDate?: string;
    modificationDate?: string;
    suppressionDate?: string;
    postId?: string;
    commentaireParentId?: string;
    responses?: Array<Commentaire>;
    tenantId?: string;
};

