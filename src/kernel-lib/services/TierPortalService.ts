/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankAccount } from '../models/BankAccount';
import type { ChangePasswordRequest } from '../models/ChangePasswordRequest';
import type { ThirdParty } from '../models/ThirdParty';
import type { TierPortalStatistics } from '../models/TierPortalStatistics';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierPortalService {
    /**
     * Changer mon mot de passe
     * @param requestBody
     * @returns void
     * @throws ApiError
     */
    public static changePassword(
        requestBody: ChangePasswordRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/portal/change-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Mon profil tiers
     * @returns ThirdParty OK
     * @throws ApiError
     */
    public static getMyProfile(): CancelablePromise<ThirdParty> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/portal/me',
        });
    }
    /**
     * Mettre à jour mon profil
     * @param requestBody
     * @returns ThirdParty OK
     * @throws ApiError
     */
    public static updateMyProfile(
        requestBody: ThirdParty,
    ): CancelablePromise<ThirdParty> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/portal/me',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Tableau de bord enrichi
     * Retourne les statistiques complètes du tiers connecté.
     * @returns TierPortalStatistics OK
     * @throws ApiError
     */
    public static getDashboard(): CancelablePromise<TierPortalStatistics> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/portal/dashboard',
        });
    }
    /**
     * Mes comptes bancaires
     * @returns BankAccount OK
     * @throws ApiError
     */
    public static getMyBankAccounts(): CancelablePromise<Array<BankAccount>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/portal/bank-accounts',
        });
    }
}
