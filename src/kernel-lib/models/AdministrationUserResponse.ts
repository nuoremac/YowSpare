/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RoleRef } from './RoleRef';
export type AdministrationUserResponse = {
    id?: string;
    tenantId?: string;
    actorId?: string;
    username?: string;
    email?: string;
    phoneNumber?: string;
    status?: string;
    plan?: string;
    accountType?: string;
    onboardingStatus?: string;
    onboardingStep?: number;
    emailVerified?: boolean;
    emailVerifiedAt?: string;
    phoneVerified?: boolean;
    mfaEnabled?: boolean;
    mfaChannel?: string;
    forcePasswordChange?: boolean;
    createdAt?: string;
    updatedAt?: string;
    firstName?: string;
    lastName?: string;
    roles?: Array<RoleRef>;
};

