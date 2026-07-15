/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type EntityStats = {
    entityId?: string;
    entityType?: EntityStats.entityType;
    totalLikes?: number;
    totalDislikes?: number;
    likedUsers?: Array<string>;
    dislikedUsers?: Array<string>;
    tenantId?: string;
};
export namespace EntityStats {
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

