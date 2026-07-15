/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAdminResetPasswordResponse } from '../models/ApiResponseAdminResetPasswordResponse';
import type { ApiResponseCaptchaChallengeResponse } from '../models/ApiResponseCaptchaChallengeResponse';
import type { ApiResponseCaptchaVerificationResponse } from '../models/ApiResponseCaptchaVerificationResponse';
import type { ApiResponseContextualLoginResponse } from '../models/ApiResponseContextualLoginResponse';
import type { ApiResponseDiscoverLoginContextsResponse } from '../models/ApiResponseDiscoverLoginContextsResponse';
import type { ApiResponseDiscoverSignUpContextsResponse } from '../models/ApiResponseDiscoverSignUpContextsResponse';
import type { ApiResponseForgotPasswordResponse } from '../models/ApiResponseForgotPasswordResponse';
import type { ApiResponseIdentifyAccountResponse } from '../models/ApiResponseIdentifyAccountResponse';
import type { ApiResponseIssuedAuthChallengeResponse } from '../models/ApiResponseIssuedAuthChallengeResponse';
import type { ApiResponseLoginResponse } from '../models/ApiResponseLoginResponse';
import type { ApiResponseObject } from '../models/ApiResponseObject';
import type { ApiResponseOtpChallengeResponse } from '../models/ApiResponseOtpChallengeResponse';
import type { ApiResponseOtpVerificationResponse } from '../models/ApiResponseOtpVerificationResponse';
import type { ApiResponseUserAccountResponse } from '../models/ApiResponseUserAccountResponse';
import type { ConfirmEmailVerificationRequest } from '../models/ConfirmEmailVerificationRequest';
import type { ConfirmMfaLoginRequest } from '../models/ConfirmMfaLoginRequest';
import type { ConfirmMfaRequest } from '../models/ConfirmMfaRequest';
import type { DiscoverSignUpContextsRequest } from '../models/DiscoverSignUpContextsRequest';
import type { EnableMfaRequest } from '../models/EnableMfaRequest';
import type { ForgotPasswordRequest } from '../models/ForgotPasswordRequest';
import type { IdentifyAccountRequest } from '../models/IdentifyAccountRequest';
import type { IssueOtpRequest } from '../models/IssueOtpRequest';
import type { IssuePasswordResetRequest } from '../models/IssuePasswordResetRequest';
import type { LoginRequest } from '../models/LoginRequest';
import type { PublicSignUpRequest } from '../models/PublicSignUpRequest';
import type { RegisterUserRequest } from '../models/RegisterUserRequest';
import type { ResetPasswordRequest } from '../models/ResetPasswordRequest';
import type { SelectLoginContextRequest } from '../models/SelectLoginContextRequest';
import type { VerifyCaptchaRequest } from '../models/VerifyCaptchaRequest';
import type { VerifyOtpRequest } from '../models/VerifyOtpRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthControllerService {
    /**
     * @param userId
     * @returns ApiResponseAdminResetPasswordResponse OK
     * @throws ApiError
     */
    public static adminResetPassword(
        userId: string,
    ): CancelablePromise<ApiResponseAdminResetPasswordResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/users/{userId}/reset-password',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static signUp(
        requestBody: PublicSignUpRequest,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/sign-up',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseContextualLoginResponse OK
     * @throws ApiError
     */
    public static selectContext(
        requestBody: SelectLoginContextRequest,
    ): CancelablePromise<ApiResponseContextualLoginResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/select-context',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static resetPassword(
        requestBody: ResetPasswordRequest,
    ): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/reset-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static register17(
        requestBody: RegisterUserRequest,
    ): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/register',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOtpChallengeResponse OK
     * @throws ApiError
     */
    public static requestPhoneVerification(
        requestBody: IssueOtpRequest,
    ): CancelablePromise<ApiResponseOtpChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/phone-verification/request',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static confirmPhoneVerification(
        requestBody: ConfirmMfaRequest,
    ): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/phone-verification/confirm',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseIssuedAuthChallengeResponse OK
     * @throws ApiError
     */
    public static issuePasswordReset(
        requestBody: IssuePasswordResetRequest,
    ): CancelablePromise<ApiResponseIssuedAuthChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/password-reset/issue',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOtpChallengeResponse OK
     * @throws ApiError
     */
    public static issueOtp(
        requestBody: IssueOtpRequest,
    ): CancelablePromise<ApiResponseOtpChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/otp',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOtpVerificationResponse OK
     * @throws ApiError
     */
    public static verifyOtp(
        requestBody: VerifyOtpRequest,
    ): CancelablePromise<ApiResponseOtpVerificationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/otp/verify',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseOtpChallengeResponse OK
     * @throws ApiError
     */
    public static enableMfa(
        requestBody: EnableMfaRequest,
    ): CancelablePromise<ApiResponseOtpChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/mfa/enable',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static disableMfa(): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/mfa/disable',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static confirmMfa(
        requestBody: ConfirmMfaRequest,
    ): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/mfa/confirm',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static login(
        requestBody: LoginRequest,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/login',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseLoginResponse OK
     * @throws ApiError
     */
    public static confirmLoginMfa(
        requestBody: ConfirmMfaLoginRequest,
    ): CancelablePromise<ApiResponseLoginResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/login/mfa/confirm',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseIdentifyAccountResponse OK
     * @throws ApiError
     */
    public static identify(
        requestBody: IdentifyAccountRequest,
    ): CancelablePromise<ApiResponseIdentifyAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/identify',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseForgotPasswordResponse OK
     * @throws ApiError
     */
    public static forgotPassword(
        requestBody: ForgotPasswordRequest,
    ): CancelablePromise<ApiResponseForgotPasswordResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/forgot-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseIssuedAuthChallengeResponse OK
     * @throws ApiError
     */
    public static resendEmailVerification(
        requestBody: Record<string, any>,
    ): CancelablePromise<ApiResponseIssuedAuthChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/email-verification/resend',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseIssuedAuthChallengeResponse OK
     * @throws ApiError
     */
    public static requestEmailVerification(): CancelablePromise<ApiResponseIssuedAuthChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/email-verification/request',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static confirmEmailVerification(
        requestBody: ConfirmEmailVerificationRequest,
    ): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/email-verification/confirm',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseDiscoverSignUpContextsResponse OK
     * @throws ApiError
     */
    public static discoverSignUpContexts(
        requestBody: DiscoverSignUpContextsRequest,
    ): CancelablePromise<ApiResponseDiscoverSignUpContextsResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/discover-sign-up-contexts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseDiscoverLoginContextsResponse OK
     * @throws ApiError
     */
    public static discoverContexts(
        requestBody: LoginRequest,
    ): CancelablePromise<ApiResponseDiscoverLoginContextsResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/discover-contexts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCaptchaChallengeResponse OK
     * @throws ApiError
     */
    public static issueCaptcha(): CancelablePromise<ApiResponseCaptchaChallengeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/captcha',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseCaptchaVerificationResponse OK
     * @throws ApiError
     */
    public static verifyCaptcha(
        requestBody: VerifyCaptchaRequest,
    ): CancelablePromise<ApiResponseCaptchaVerificationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/captcha/verify',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
