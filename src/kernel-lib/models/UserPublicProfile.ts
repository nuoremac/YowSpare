/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PublicContentInfo } from './PublicContentInfo';
export type UserPublicProfile = {
    id?: string;
    firstName?: string;
    lastName?: string;
    biography?: string;
    photoId?: string;
    followersCount?: number;
    followingCount?: number;
    isFollowing?: boolean;
    contents?: Array<PublicContentInfo>;
};

