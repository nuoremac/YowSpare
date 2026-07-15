/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseMedicalCertificateResponse } from '../models/ApiResponseMedicalCertificateResponse';
import type { SubmitMyCertificateRequest } from '../models/SubmitMyCertificateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MedicalSelfServiceControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseMedicalCertificateResponse OK
     * @throws ApiError
     */
    public static submitMyCertificate(
        requestBody: SubmitMyCertificateRequest,
    ): CancelablePromise<ApiResponseMedicalCertificateResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/medical/me/certificates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
