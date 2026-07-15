/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Ratings = {
    id?: string;
    entityType?: Ratings.entityType;
    userId?: string;
    likeCount?: number;
    dislikeCount?: number;
    score?: number;
    entityId?: string;
    feedback?: string;
    evaluationDate?: string;
    tenantId?: string;
};
export namespace Ratings {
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

