/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingEntryView } from '../models/AccountingEntryView';
import type { AccountingOperationView } from '../models/AccountingOperationView';
import type { AccountingSettingView } from '../models/AccountingSettingView';
import type { AccountView } from '../models/AccountView';
import type { BankReconciliationView } from '../models/BankReconciliationView';
import type { BankStatementPostingView } from '../models/BankStatementPostingView';
import type { CashRegisterPostingView } from '../models/CashRegisterPostingView';
import type { CreateAccountRequest } from '../models/CreateAccountRequest';
import type { CreateBankReconciliationRequest } from '../models/CreateBankReconciliationRequest';
import type { CreateBankStatementPostingRequest } from '../models/CreateBankStatementPostingRequest';
import type { CreateCashRegisterPostingRequest } from '../models/CreateCashRegisterPostingRequest';
import type { CreateDraftEntryRequest } from '../models/CreateDraftEntryRequest';
import type { CreateEntryRequest } from '../models/CreateEntryRequest';
import type { CreateInvoiceAccountingRequest } from '../models/CreateInvoiceAccountingRequest';
import type { CreateInvoiceUploadRequest } from '../models/CreateInvoiceUploadRequest';
import type { CreateLetteringRequest } from '../models/CreateLetteringRequest';
import type { CreateOperationRequest } from '../models/CreateOperationRequest';
import type { CreatePlanAccountRequest } from '../models/CreatePlanAccountRequest';
import type { CreatePointingRequest } from '../models/CreatePointingRequest';
import type { CreateStockMovementPostingRequest } from '../models/CreateStockMovementPostingRequest';
import type { DraftEntryView } from '../models/DraftEntryView';
import type { GenerateAccountRequest } from '../models/GenerateAccountRequest';
import type { InvoiceAccountingView } from '../models/InvoiceAccountingView';
import type { InvoiceUploadView } from '../models/InvoiceUploadView';
import type { JournalAuditView } from '../models/JournalAuditView';
import type { JournalView } from '../models/JournalView';
import type { LetteringView } from '../models/LetteringView';
import type { PlanAccountView } from '../models/PlanAccountView';
import type { PointingView } from '../models/PointingView';
import type { StockMovementPostingView } from '../models/StockMovementPostingView';
import type { UpdateAccountRequest } from '../models/UpdateAccountRequest';
import type { UpdateEntryRequest } from '../models/UpdateEntryRequest';
import type { UpsertSettingRequest } from '../models/UpsertSettingRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingBookkeepingControllerService {
    /**
     * @param requestBody
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static upsertSetting(
        requestBody: UpsertSettingRequest,
    ): CancelablePromise<AccountingSettingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/settings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param entryId
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static getEntry(
        entryId: string,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/entries/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param entryId
     * @param requestBody
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static updateEntry(
        entryId: string,
        requestBody: UpdateEntryRequest,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/entries/{entryId}',
            path: {
                'entryId': entryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param entryId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteEntry(
        entryId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/entries/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param entryId
     * @returns any OK
     * @throws ApiError
     */
    public static deactivateEntry(
        entryId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/entries/{entryId}/deactivate',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param entryId
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static cancelEntry(
        entryId: string,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/entries/{entryId}/cancel',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param accountId
     * @returns AccountView OK
     * @throws ApiError
     */
    public static getAccount(
        accountId: string,
    ): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/accounts/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @param accountId
     * @param requestBody
     * @returns AccountView OK
     * @throws ApiError
     */
    public static updateAccount(
        accountId: string,
        requestBody: UpdateAccountRequest,
    ): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/accounts/{accountId}',
            path: {
                'accountId': accountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param accountId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteAccount(
        accountId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/accounts/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns StockMovementPostingView OK
     * @throws ApiError
     */
    public static listStockMovementPostings(): CancelablePromise<Array<StockMovementPostingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/stock-movement-postings',
        });
    }
    /**
     * @param requestBody
     * @returns StockMovementPostingView OK
     * @throws ApiError
     */
    public static createStockMovementPosting(
        requestBody: CreateStockMovementPostingRequest,
    ): CancelablePromise<StockMovementPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/stock-movement-postings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PointingView OK
     * @throws ApiError
     */
    public static listPointings(): CancelablePromise<Array<PointingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/pointings',
        });
    }
    /**
     * @param requestBody
     * @returns PointingView OK
     * @throws ApiError
     */
    public static createPointing(
        requestBody: CreatePointingRequest,
    ): CancelablePromise<PointingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/pointings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccounts2(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-accounts',
        });
    }
    /**
     * @param requestBody
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static createPlanAccount2(
        requestBody: CreatePlanAccountRequest,
    ): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/plan-accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static initPlan(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/plan-accounts/init-ohada',
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static listOperations(): CancelablePromise<Array<AccountingOperationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/operations',
        });
    }
    /**
     * @param requestBody
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static createOperation(
        requestBody: CreateOperationRequest,
    ): CancelablePromise<AccountingOperationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/operations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns LetteringView OK
     * @throws ApiError
     */
    public static listLetterings(): CancelablePromise<Array<LetteringView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/letterings',
        });
    }
    /**
     * @param requestBody
     * @returns LetteringView OK
     * @throws ApiError
     */
    public static createLettering(
        requestBody: CreateLetteringRequest,
    ): CancelablePromise<LetteringView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/letterings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceUploadView OK
     * @throws ApiError
     */
    public static listInvoiceUploads(): CancelablePromise<Array<InvoiceUploadView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/invoice-uploads',
        });
    }
    /**
     * @param requestBody
     * @returns InvoiceUploadView OK
     * @throws ApiError
     */
    public static createInvoiceUpload(
        requestBody: CreateInvoiceUploadRequest,
    ): CancelablePromise<InvoiceUploadView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/invoice-uploads',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static listInvoiceAccounting(): CancelablePromise<Array<InvoiceAccountingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/invoice-accounting',
        });
    }
    /**
     * @param requestBody
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static createInvoiceAccounting(
        requestBody: CreateInvoiceAccountingRequest,
    ): CancelablePromise<InvoiceAccountingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/invoice-accounting',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listEntries(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/entries',
        });
    }
    /**
     * @param requestBody
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static createEntry(
        requestBody: CreateEntryRequest,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/entries',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param entryId
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static validateEntry(
        entryId: string,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/entries/{entryId}/validate',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static generateEntry1(
        requestBody: CreateOperationRequest,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/entries/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns DraftEntryView OK
     * @throws ApiError
     */
    public static listDraftEntries(): CancelablePromise<Array<DraftEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/draft-entries',
        });
    }
    /**
     * @param requestBody
     * @returns DraftEntryView OK
     * @throws ApiError
     */
    public static createDraftEntry(
        requestBody: CreateDraftEntryRequest,
    ): CancelablePromise<DraftEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/draft-entries',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param draftEntryId
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static postDraftEntry(
        draftEntryId: string,
    ): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/draft-entries/{draftEntryId}/post',
            path: {
                'draftEntryId': draftEntryId,
            },
        });
    }
    /**
     * @returns CashRegisterPostingView OK
     * @throws ApiError
     */
    public static listCashRegisterPostings(): CancelablePromise<Array<CashRegisterPostingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/cash-register-postings',
        });
    }
    /**
     * @param requestBody
     * @returns CashRegisterPostingView OK
     * @throws ApiError
     */
    public static createCashRegisterPosting(
        requestBody: CreateCashRegisterPostingRequest,
    ): CancelablePromise<CashRegisterPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/cash-register-postings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BankStatementPostingView OK
     * @throws ApiError
     */
    public static listBankStatementPostings(): CancelablePromise<Array<BankStatementPostingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/bank-statement-postings',
        });
    }
    /**
     * @param requestBody
     * @returns BankStatementPostingView OK
     * @throws ApiError
     */
    public static createBankStatementPosting(
        requestBody: CreateBankStatementPostingRequest,
    ): CancelablePromise<BankStatementPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/bank-statement-postings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BankReconciliationView OK
     * @throws ApiError
     */
    public static listBankReconciliations(): CancelablePromise<Array<BankReconciliationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/bank-reconciliations',
        });
    }
    /**
     * @param requestBody
     * @returns BankReconciliationView OK
     * @throws ApiError
     */
    public static createBankReconciliation(
        requestBody: CreateBankReconciliationRequest,
    ): CancelablePromise<BankReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/bank-reconciliations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listAccounts2(): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/accounts',
        });
    }
    /**
     * @param requestBody
     * @returns AccountView OK
     * @throws ApiError
     */
    public static createAccount2(
        requestBody: CreateAccountRequest,
    ): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns AccountView OK
     * @throws ApiError
     */
    public static generateAccount1(
        requestBody: GenerateAccountRequest,
    ): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/accounts/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param accountClass
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccountsByClass2(
        accountClass: string,
    ): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-accounts/class/{accountClass}',
            path: {
                'accountClass': accountClass,
            },
        });
    }
    /**
     * @param type
     * @returns JournalView OK
     * @throws ApiError
     */
    public static listJournalsByType(
        type: string,
    ): CancelablePromise<Array<JournalView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/type/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @param query
     * @returns JournalView OK
     * @throws ApiError
     */
    public static searchJournals(
        query: string,
    ): CancelablePromise<Array<JournalView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @param type
     * @returns number OK
     * @throws ApiError
     */
    public static countJournalsByType(
        type: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/count/type/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAudits2(): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journal-audits',
        });
    }
    /**
     * @param journalId
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static searchEntries(
        journalId?: string,
    ): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/entries/search',
            query: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listNonValidatedEntries(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/entries/non-validated',
        });
    }
    /**
     * @param accountType
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listAccountsByType(
        accountType: string,
    ): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/accounts/type/{accountType}',
            path: {
                'accountType': accountType,
            },
        });
    }
    /**
     * @param query
     * @returns AccountView OK
     * @throws ApiError
     */
    public static searchAccounts1(
        query: string,
    ): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/accounts/search',
            query: {
                'query': query,
            },
        });
    }
}
