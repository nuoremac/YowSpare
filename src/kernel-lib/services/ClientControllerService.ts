/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListThirdPartyBankAccountResponse } from '../models/ApiResponseListThirdPartyBankAccountResponse';
import type { ApiResponseListThirdPartyResponse } from '../models/ApiResponseListThirdPartyResponse';
import type { ApiResponseListThirdPartySearchResponse } from '../models/ApiResponseListThirdPartySearchResponse';
import type { ApiResponseThirdPartyBankAccountResponse } from '../models/ApiResponseThirdPartyBankAccountResponse';
import type { ApiResponseThirdPartyResponse } from '../models/ApiResponseThirdPartyResponse';
import type { ApiResponseThirdPartyStatisticsResponse } from '../models/ApiResponseThirdPartyStatisticsResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateCommercialThirdPartyRequest } from '../models/CreateCommercialThirdPartyRequest';
import type { ThirdPartyBankAccountRequest } from '../models/ThirdPartyBankAccountRequest';
import type { ThirdPartyFollowUpRequest } from '../models/ThirdPartyFollowUpRequest';
import type { ThirdPartyQualificationRequest } from '../models/ThirdPartyQualificationRequest';
import type { UpdateThirdPartyRequest } from '../models/UpdateThirdPartyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ClientControllerService {
    /**
     * @param organizationId
     * @param prospect
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listByOrganization6(
        organizationId: string,
        prospect?: boolean,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients',
            query: {
                'organizationId': organizationId,
                'prospect': prospect,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static create35(
        requestBody: CreateCommercialThirdPartyRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static recomputeScore4(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/score/recompute',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static resendCredentials4(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/resend-credentials',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseListThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts5(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseListThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static addBankAccount4(
        thirdPartyId: string,
        requestBody: ThirdPartyBankAccountRequest,
    ): CancelablePromise<ApiResponseThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static getById6(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static delete15(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/clients/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static update20(
        thirdPartyId: string,
        requestBody: UpdateThirdPartyRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static qualify4(
        thirdPartyId: string,
        requestBody: ThirdPartyQualificationRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/qualification',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static scheduleFollowUp5(
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/follow-up/schedule',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static completeFollowUp5(
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/follow-up/complete',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static deactivate11(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/deactivate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineBankAccount4(
        thirdPartyId: string,
        requestBody: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/bank-account',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @param bankAccountId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static setPrimaryBankAccount4(
        thirdPartyId: string,
        bankAccountId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static activate8(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/activate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param requestBody
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineAccountingAccount4(
        thirdPartyId: string,
        requestBody: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/accounting-account',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutBankAccount4(
        organizationId: string,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/without-bank-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutAccountingAccount4(
        organizationId: string,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/without-accounting-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseThirdPartyStatisticsResponse OK
     * @throws ApiError
     */
    public static statistics4(
        organizationId: string,
    ): CancelablePromise<ApiResponseThirdPartyStatisticsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/statistics',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param q
     * @param segment
     * @param minimumQualificationScore
     * @param active
     * @param followUpStatus
     * @param page
     * @param size
     * @returns ApiResponseListThirdPartySearchResponse OK
     * @throws ApiError
     */
    public static searchByOrganization4(
        organizationId: string,
        q: string,
        segment?: string,
        minimumQualificationScore?: number,
        active?: boolean,
        followUpStatus?: string,
        page?: number,
        size: number = 20,
    ): CancelablePromise<ApiResponseListThirdPartySearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/search',
            query: {
                'organizationId': organizationId,
                'q': q,
                'segment': segment,
                'minimumQualificationScore': minimumQualificationScore,
                'active': active,
                'followUpStatus': followUpStatus,
                'page': page,
                'size': size,
            },
        });
    }
    /**
     * @param organizationId
     * @param bankAccountNumber
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static findByBankAccount4(
        organizationId: string,
        bankAccountNumber: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/by-bank-account/{bankAccountNumber}',
            path: {
                'bankAccountNumber': bankAccountNumber,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param organizationId
     * @param accountingAccount
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static findByAccountingAccount4(
        organizationId: string,
        accountingAccount: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/by-accounting-account/{accountingAccount}',
            path: {
                'accountingAccount': accountingAccount,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @param bankAccountId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteBankAccount4(
        thirdPartyId: string,
        bankAccountId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/clients/{thirdPartyId}/bank-accounts/{bankAccountId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
}
