/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingDashboardView } from '../models/AccountingDashboardView';
import type { AccountingPeriodView } from '../models/AccountingPeriodView';
import type { AttachmentView } from '../models/AttachmentView';
import type { ClosingRunView } from '../models/ClosingRunView';
import type { CompleteSynchronizationJobRequest } from '../models/CompleteSynchronizationJobRequest';
import type { CreateAttachmentRequest } from '../models/CreateAttachmentRequest';
import type { CreateFiscalYearRequest } from '../models/CreateFiscalYearRequest';
import type { CreateFixedAssetRequest } from '../models/CreateFixedAssetRequest';
import type { CreateNotificationRequest } from '../models/CreateNotificationRequest';
import type { CreatePeriodRequest } from '../models/CreatePeriodRequest';
import type { CreateTaxDeclarationRequest } from '../models/CreateTaxDeclarationRequest';
import type { DepreciateFixedAssetRequest } from '../models/DepreciateFixedAssetRequest';
import type { FiscalYearView } from '../models/FiscalYearView';
import type { FixedAssetView } from '../models/FixedAssetView';
import type { GenerateReportExportRequest } from '../models/GenerateReportExportRequest';
import type { NotificationView } from '../models/NotificationView';
import type { ReportExportView } from '../models/ReportExportView';
import type { StartClosingRunRequest } from '../models/StartClosingRunRequest';
import type { StartSynchronizationJobRequest } from '../models/StartSynchronizationJobRequest';
import type { SynchronizationJobView } from '../models/SynchronizationJobView';
import type { TaxDeclarationView } from '../models/TaxDeclarationView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingOperationsControllerService {
    /**
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static listTaxDeclarations(): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/tax-declarations',
        });
    }
    /**
     * @param requestBody
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static createTaxDeclaration(
        requestBody: CreateTaxDeclarationRequest,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/tax-declarations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param declarationId
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static submitTaxDeclaration(
        declarationId: string,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/tax-declarations/{declarationId}/submit',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static listSynchronizationJobs(): CancelablePromise<Array<SynchronizationJobView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/synchronization-jobs',
        });
    }
    /**
     * @param requestBody
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static startSynchronizationJob(
        requestBody: StartSynchronizationJobRequest,
    ): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/synchronization-jobs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param jobId
     * @param requestBody
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static completeSynchronizationJob(
        jobId: string,
        requestBody: CompleteSynchronizationJobRequest,
    ): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/synchronization-jobs/{jobId}/complete',
            path: {
                'jobId': jobId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static listReportExports(): CancelablePromise<Array<ReportExportView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/report-exports',
        });
    }
    /**
     * @param requestBody
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static generateReport(
        requestBody: GenerateReportExportRequest,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/report-exports',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listPeriods1(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periods',
        });
    }
    /**
     * @param requestBody
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static createPeriod1(
        requestBody: CreatePeriodRequest,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/periods',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param periodId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static closePeriod1(
        periodId: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/periods/{periodId}/close',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static listNotifications(): CancelablePromise<Array<NotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/notifications',
        });
    }
    /**
     * @param requestBody
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static createNotification(
        requestBody: CreateNotificationRequest,
    ): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/notifications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param notificationId
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static acknowledgeNotification(
        notificationId: string,
    ): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/notifications/{notificationId}/acknowledge',
            path: {
                'notificationId': notificationId,
            },
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static listFixedAssets(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/fixed-assets',
        });
    }
    /**
     * @param requestBody
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static createFixedAsset(
        requestBody: CreateFixedAssetRequest,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fixed-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param fixedAssetId
     * @param requestBody
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static depreciateFixedAsset(
        fixedAssetId: string,
        requestBody: DepreciateFixedAssetRequest,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fixed-assets/{fixedAssetId}/depreciate',
            path: {
                'fixedAssetId': fixedAssetId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static listFiscalYears1(): CancelablePromise<Array<FiscalYearView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/fiscal-years',
        });
    }
    /**
     * @param requestBody
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static createFiscalYear1(
        requestBody: CreateFiscalYearRequest,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fiscal-years',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param fiscalYearId
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static closeFiscalYear1(
        fiscalYearId: string,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fiscal-years/{fiscalYearId}/close',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static listClosingRuns(): CancelablePromise<Array<ClosingRunView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/closing-runs',
        });
    }
    /**
     * @param requestBody
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static startClosingRun(
        requestBody: StartClosingRunRequest,
    ): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/closing-runs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param runId
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static completeClosingRun(
        runId: string,
    ): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/closing-runs/{runId}/complete',
            path: {
                'runId': runId,
            },
        });
    }
    /**
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static listAttachments(): CancelablePromise<Array<AttachmentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/attachments',
        });
    }
    /**
     * @param requestBody
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static createAttachment(
        requestBody: CreateAttachmentRequest,
    ): CancelablePromise<AttachmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/attachments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingDashboardView OK
     * @throws ApiError
     */
    public static dashboard2(): CancelablePromise<AccountingDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/dashboard',
        });
    }
}
