/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Comment = {
    id?: string;
    content?: string;
    commentByUser?: string;
    commentByName?: string;
    createdAt?: string;
    updatedAt?: string;
    entityId?: string;
    entityType?: Comment.entityType;
    tenantId?: string;
};
export namespace Comment {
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

