/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AbonnementCreateDTO = {
    /**
     * Content ID to which the user is subscribed
     */
    contentId: string;
    /**
     * Author ID of the content
     */
    authorId: string;
    /**
     * Type of the content (BLOG, PODCAST, COURSE)
     */
    contentType: AbonnementCreateDTO.contentType;
};
export namespace AbonnementCreateDTO {
    /**
     * Type of the content (BLOG, PODCAST, COURSE)
     */
    export enum contentType {
        BLOG = 'BLOG',
        PODCAST = 'PODCAST',
        COURSE = 'COURSE',
        COMMENT = 'COMMENT',
    }
}

