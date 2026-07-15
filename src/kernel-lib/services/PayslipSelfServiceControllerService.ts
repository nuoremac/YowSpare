/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListMyPayslipResponse } from '../models/ApiResponseListMyPayslipResponse';
import type { ApiResponseListPayslipLineResponse } from '../models/ApiResponseListPayslipLineResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayslipSelfServiceControllerService {
    /**
     * @returns ApiResponseListMyPayslipResponse OK
     * @throws ApiError
     */
    public static myPayslips(): CancelablePromise<ApiResponseListMyPayslipResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/my-entries',
        });
    }
    /**
     * @param entryId
     * @returns ApiResponseListPayslipLineResponse OK
     * @throws ApiError
     */
    public static myPayslipLines(
        entryId: string,
    ): CancelablePromise<ApiResponseListPayslipLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payroll/my-entries/{entryId}/payslip',
            path: {
                'entryId': entryId,
            },
        });
    }
}
