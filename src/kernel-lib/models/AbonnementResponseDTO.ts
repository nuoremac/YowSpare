/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AbonnementResponseDTO = {
    /**
     * Subscription ID
     */
    id?: string;
    /**
     * Subscriber User ID
     */
    userId?: string;
    /**
     * Author ID of the content
     */
    authorId?: string;
    /**
     * Content ID to which the user is subscribed
     */
    contentId?: string;
    /**
     * Type of the content
     */
    contentType?: AbonnementResponseDTO.contentType;
    /**
     * Subscription creation date
     */
    createdAt?: string;
};
export namespace AbonnementResponseDTO {
    /**
     * Type of the content
     */
    export enum contentType {
        BLOG = 'BLOG',
        PODCAST = 'PODCAST',
        COURSE = 'COURSE',
        COMMENT = 'COMMENT',
    }
}

