/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataSourceMode } from './DataSourceMode';
import type { OnboardingFlow } from './OnboardingFlow';
import type { PermissionDescriptor } from './PermissionDescriptor';
import type { RoleTemplate } from './RoleTemplate';
export type PayrollOnboardingManifest = {
    module?: string;
    version?: string;
    requiredServiceCode?: string;
    permissions?: Array<PermissionDescriptor>;
    suggestedRoleTemplates?: Array<RoleTemplate>;
    dataSourceModes?: Array<DataSourceMode>;
    onboardingFlow?: OnboardingFlow;
};

