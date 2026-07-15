/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AuditLogView } from '../models/AuditLogView';
import type { BankView } from '../models/BankView';
import type { BatchStatementLinesRequest } from '../models/BatchStatementLinesRequest';
import type { CreateBankRequest } from '../models/CreateBankRequest';
import type { CreateStatementLineRequest } from '../models/CreateStatementLineRequest';
import type { CreateTransactionTypeRequest } from '../models/CreateTransactionTypeRequest';
import type { StatementLineView } from '../models/StatementLineView';
import type { TransactionTypeView } from '../models/TransactionTypeView';
import type { UpdateBankRequest } from '../models/UpdateBankRequest';
import type { UpdateTransactionTypeRequest } from '../models/UpdateTransactionTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyBankingCatalogControllerService {
    /**
     * @param id
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static getTransactionType1(
        id: string,
    ): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static updateTransactionType(
        id: string,
        requestBody: UpdateTransactionTypeRequest,
    ): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTransactionType(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns BankView OK
     * @throws ApiError
     */
    public static getBank(
        id: string,
    ): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns BankView OK
     * @throws ApiError
     */
    public static updateBank(
        id: string,
        requestBody: UpdateBankRequest,
    ): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteBank(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static listTransactionTypes1(): CancelablePromise<Array<TransactionTypeView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types',
        });
    }
    /**
     * @param requestBody
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static createTransactionType(
        requestBody: CreateTransactionTypeRequest,
    ): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/transaction-types',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static createStatementLine(
        requestBody: CreateStatementLineRequest,
    ): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static resetStatementLine(
        id: string,
    ): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/{id}/reset',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static ignoreStatementLine(
        id: string,
    ): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/{id}/ignore',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param statementId
     * @param requestBody
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static createBatch(
        statementId: string,
        requestBody: BatchStatementLinesRequest,
    ): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/statement/{statementId}/batch',
            path: {
                'statementId': statementId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static listBanks2(): CancelablePromise<Array<BankView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks',
        });
    }
    /**
     * @param requestBody
     * @returns BankView OK
     * @throws ApiError
     */
    public static createBank(
        requestBody: CreateBankRequest,
    ): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param category
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static listTransactionTypesByCategory(
        category: string,
    ): CancelablePromise<Array<TransactionTypeView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types/category/{category}',
            path: {
                'category': category,
            },
        });
    }
    /**
     * @param id
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static getStatementLine(
        id: string,
    ): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @returns any OK
     * @throws ApiError
     */
    public static deleteStatementLine(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/statement-lines/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param statementId
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listStatementLines(
        statementId: string,
    ): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listUnmatchedStatementLines(
        statementId: string,
    ): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}/unmatched',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param statementId
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listMatchedStatementLines(
        statementId: string,
    ): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}/matched',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @param code
     * @returns BankView OK
     * @throws ApiError
     */
    public static getBankByCode(
        code: string,
    ): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks/code/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listAuditLogs(): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs',
        });
    }
    /**
     * @param id
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static getAuditLog(
        id: string,
    ): CancelablePromise<AuditLogView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listToday(): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/today',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static listModules(): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/modules',
        });
    }
    /**
     * @param entityId
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listByEntity1(
        entityId: string,
    ): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/entity/{entityId}',
            path: {
                'entityId': entityId,
            },
        });
    }
    /**
     * @returns number OK
     * @throws ApiError
     */
    public static countAuditLogs(): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/count',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static listActions(): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/actions',
        });
    }
}
