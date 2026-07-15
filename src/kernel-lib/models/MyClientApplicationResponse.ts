/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ServiceEntitlement } from './ServiceEntitlement';
export type MyClientApplicationResponse = {
    clientApplicationId?: string;
    clientId?: string;
    tenantId?: string;
    organizationId?: string;
    agencyId?: string;
    allowedServices?: Array<string>;
    services?: Array<ServiceEntitlement>;
};

