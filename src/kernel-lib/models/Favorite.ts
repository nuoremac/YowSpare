/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Favorite = {
    id?: string;
    userId?: string;
    entityId?: string;
    contentType?: Favorite.contentType;
    tenantId?: string;
    createdAt?: string;
};
export namespace Favorite {
    export enum contentType {
        BLOG = 'BLOG',
        PODCAST = 'PODCAST',
        COURSE = 'COURSE',
        COMMENT = 'COMMENT',
    }
}

