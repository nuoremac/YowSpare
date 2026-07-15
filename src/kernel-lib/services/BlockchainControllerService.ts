/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnchorDocumentRequest } from '../models/AnchorDocumentRequest';
import type { ApiResponseBlockResponse } from '../models/ApiResponseBlockResponse';
import type { ApiResponseChainValidationReport } from '../models/ApiResponseChainValidationReport';
import type { ApiResponseGeneratedWalletResponse } from '../models/ApiResponseGeneratedWalletResponse';
import type { ApiResponseListBlockResponse } from '../models/ApiResponseListBlockResponse';
import type { ApiResponseListTransactionResponse } from '../models/ApiResponseListTransactionResponse';
import type { ApiResponseListWalletResponse } from '../models/ApiResponseListWalletResponse';
import type { ApiResponseSignatureResponse } from '../models/ApiResponseSignatureResponse';
import type { ApiResponseSigningPayloadResponse } from '../models/ApiResponseSigningPayloadResponse';
import type { ApiResponseTransactionResponse } from '../models/ApiResponseTransactionResponse';
import type { CreateWalletRequest } from '../models/CreateWalletRequest';
import type { MineBlockRequest } from '../models/MineBlockRequest';
import type { SignPayloadRequest } from '../models/SignPayloadRequest';
import type { TransactionRequest } from '../models/TransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BlockchainControllerService {
    /**
     * @param organizationId
     * @returns ApiResponseListWalletResponse OK
     * @throws ApiError
     */
    public static listWallets(
        organizationId: string,
    ): CancelablePromise<ApiResponseListWalletResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/wallets',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseGeneratedWalletResponse OK
     * @throws ApiError
     */
    public static createWallet(
        requestBody: CreateWalletRequest,
    ): CancelablePromise<ApiResponseGeneratedWalletResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/wallets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param chainCode
     * @returns ApiResponseListTransactionResponse OK
     * @throws ApiError
     */
    public static listTransactions(
        organizationId: string,
        chainCode: string = 'COMOPS_MAIN',
    ): CancelablePromise<ApiResponseListTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/transactions',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static submitTransaction(
        requestBody: TransactionRequest,
    ): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/transactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseSigningPayloadResponse OK
     * @throws ApiError
     */
    public static signingPayload(
        requestBody: TransactionRequest,
    ): CancelablePromise<ApiResponseSigningPayloadResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/transactions/signing-payload',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseBlockResponse OK
     * @throws ApiError
     */
    public static mine(
        requestBody: MineBlockRequest,
    ): CancelablePromise<ApiResponseBlockResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/mine',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseSignatureResponse OK
     * @throws ApiError
     */
    public static signPayload(
        requestBody: SignPayloadRequest,
    ): CancelablePromise<ApiResponseSignatureResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/crypto/sign',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static anchorDocument(
        requestBody: AnchorDocumentRequest,
    ): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/anchors',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param chainCode
     * @returns ApiResponseChainValidationReport OK
     * @throws ApiError
     */
    public static validate6(
        organizationId: string,
        chainCode: string = 'COMOPS_MAIN',
    ): CancelablePromise<ApiResponseChainValidationReport> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/validate',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @param organizationId
     * @param chainCode
     * @returns ApiResponseListBlockResponse OK
     * @throws ApiError
     */
    public static listBlocks(
        organizationId: string,
        chainCode: string = 'COMOPS_MAIN',
    ): CancelablePromise<ApiResponseListBlockResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/blocks',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @param blockId
     * @returns ApiResponseListTransactionResponse OK
     * @throws ApiError
     */
    public static listBlockTransactions(
        blockId: string,
    ): CancelablePromise<ApiResponseListTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/blocks/{blockId}/transactions',
            path: {
                'blockId': blockId,
            },
        });
    }
}
