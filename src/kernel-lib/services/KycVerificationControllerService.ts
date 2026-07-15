/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DocumentAnalysisResponse } from '../models/DocumentAnalysisResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class KycVerificationControllerService {
    /**
     * @param formData
     * @returns DocumentAnalysisResponse OK
     * @throws ApiError
     */
    public static verify(
        formData?: {
            file: Blob;
        },
    ): CancelablePromise<DocumentAnalysisResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/kyc/verify',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
}
