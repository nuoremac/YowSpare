/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EmailRequestDto } from '../models/EmailRequestDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmailControllerService {
    /**
     * @param requestBody
     * @returns string OK
     * @throws ApiError
     */
    public static envoyerEmail(
        requestBody: EmailRequestDto,
    ): CancelablePromise<Record<string, string>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/newsletter/emails/send',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
