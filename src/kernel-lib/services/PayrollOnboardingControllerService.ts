/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponsePayrollOnboardingManifest } from '../models/ApiResponsePayrollOnboardingManifest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayrollOnboardingControllerService {
    /**
     * @returns ApiResponsePayrollOnboardingManifest OK
     * @throws ApiError
     */
    public static manifest(): CancelablePromise<ApiResponsePayrollOnboardingManifest> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/onboarding/manifest',
        });
    }
}
