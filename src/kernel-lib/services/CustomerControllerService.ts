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
export class CustomerControllerService {
    /**
     * @param organizationId
     * @param prospect
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listByOrganization5(
        organizationId: string,
        prospect?: boolean,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers',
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
    public static create34(
        requestBody: CreateCommercialThirdPartyRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static recomputeScore3(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customers/{thirdPartyId}/score/recompute',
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
    public static resendCredentials3(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customers/{thirdPartyId}/resend-credentials',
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
    public static listBankAccounts4(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseListThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/{thirdPartyId}/bank-accounts',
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
    public static addBankAccount3(
        thirdPartyId: string,
        requestBody: ThirdPartyBankAccountRequest,
    ): CancelablePromise<ApiResponseThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customers/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param memberId
     * @param organizationId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static linkEmployee(
        id: string,
        memberId: string,
        organizationId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customers/{id}/link-employee/{memberId}',
            path: {
                'id': id,
                'memberId': memberId,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param thirdPartyId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static getById5(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/{thirdPartyId}',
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
    public static delete14(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/customers/{thirdPartyId}',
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
    public static update19(
        thirdPartyId: string,
        requestBody: UpdateThirdPartyRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}',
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
    public static qualify3(
        thirdPartyId: string,
        requestBody: ThirdPartyQualificationRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/qualification',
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
    public static scheduleFollowUp4(
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/follow-up/schedule',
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
    public static completeFollowUp4(
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/follow-up/complete',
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
    public static deactivate10(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/deactivate',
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
    public static defineBankAccount3(
        thirdPartyId: string,
        requestBody: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/bank-account',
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
    public static setPrimaryBankAccount3(
        thirdPartyId: string,
        bankAccountId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary',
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
    public static activate7(
        thirdPartyId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/activate',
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
    public static defineAccountingAccount3(
        thirdPartyId: string,
        requestBody: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/customers/{thirdPartyId}/accounting-account',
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
    public static listWithoutBankAccount3(
        organizationId: string,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/without-bank-account',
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
    public static listWithoutAccountingAccount3(
        organizationId: string,
    ): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/without-accounting-account',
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
    public static statistics3(
        organizationId: string,
    ): CancelablePromise<ApiResponseThirdPartyStatisticsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/statistics',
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
    public static searchByOrganization3(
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
            url: '/api/customers/search',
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
     * @param memberId
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static getByMember(
        memberId: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/by-member/{memberId}',
            path: {
                'memberId': memberId,
            },
        });
    }
    /**
     * @param organizationId
     * @param bankAccountNumber
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static findByBankAccount3(
        organizationId: string,
        bankAccountNumber: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/by-bank-account/{bankAccountNumber}',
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
    public static findByAccountingAccount3(
        organizationId: string,
        accountingAccount: string,
    ): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customers/by-accounting-account/{accountingAccount}',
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
    public static deleteBankAccount3(
        thirdPartyId: string,
        bankAccountId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/customers/{thirdPartyId}/bank-accounts/{bankAccountId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static unlinkEmployee(
        id: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/customers/{id}/link-employee',
            path: {
                'id': id,
            },
        });
    }
}
