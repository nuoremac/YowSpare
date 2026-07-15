/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type DiscussionGroup = {
    groupId?: string;
    creatorName?: string;
    creatorId?: string;
    name?: string;
    type?: DiscussionGroup.type;
    description?: string;
    members?: Array<string>;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;
    status?: DiscussionGroup.status;
    tenantId?: string;
};
export namespace DiscussionGroup {
    export enum type {
        FORUM = 'FORUM',
        COMMUNITY = 'COMMUNITY',
        PUBLIC = 'PUBLIC',
    }
    export enum status {
        PENDING = 'PENDING',
        VALIDATED = 'VALIDATED',
        REJECTED = 'REJECTED',
    }
}

