/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingPeriodView } from '../models/AccountingPeriodView';
import type { AttachmentView } from '../models/AttachmentView';
import type { ClosingRunView } from '../models/ClosingRunView';
import type { CreateFiscalYearRequest } from '../models/CreateFiscalYearRequest';
import type { CreateFixedAssetRequest } from '../models/CreateFixedAssetRequest';
import type { CreatePeriodRequest } from '../models/CreatePeriodRequest';
import type { CreateTaxDeclarationRequest } from '../models/CreateTaxDeclarationRequest';
import type { FiscalYearView } from '../models/FiscalYearView';
import type { FixedAssetView } from '../models/FixedAssetView';
import type { NotificationView } from '../models/NotificationView';
import type { ReportExportView } from '../models/ReportExportView';
import type { SynchronizationJobView } from '../models/SynchronizationJobView';
import type { TaxDeclarationView } from '../models/TaxDeclarationView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingLegacyOperationsControllerService {
    /**
     * @param periodId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static closePeriode(
        periodId: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/periodes/{periodId}/close',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param periodId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static closePeriode1(
        periodId: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/periodes/{periodId}/close',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param periodId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriode(
        periodId: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param periodId
     * @param requestBody
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static updatePeriode(
        periodId: string,
        requestBody: CreatePeriodRequest,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param periodId
     * @returns any OK
     * @throws ApiError
     */
    public static deletePeriode(
        periodId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param periodId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriode1(
        periodId: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param periodId
     * @param requestBody
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static updatePeriode1(
        periodId: string,
        requestBody: CreatePeriodRequest,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param periodId
     * @returns any OK
     * @throws ApiError
     */
    public static deletePeriode1(
        periodId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/periodes/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static getExercice(
        fiscalYearId: string,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @param requestBody
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static updateExercice(
        fiscalYearId: string,
        requestBody: CreateFiscalYearRequest,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param fiscalYearId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteExercice(
        fiscalYearId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static getExercice1(
        fiscalYearId: string,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @param requestBody
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static updateExercice1(
        fiscalYearId: string,
        requestBody: CreateFiscalYearRequest,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param fiscalYearId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteExercice1(
        fiscalYearId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/exercices/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static generateTaxDeclaration(
        requestBody: CreateTaxDeclarationRequest,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/tax-declarations/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static generateTaxDeclaration1(
        requestBody: CreateTaxDeclarationRequest,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/tax-declarations/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listPeriodes(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes',
        });
    }
    /**
     * @param requestBody
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static createPeriode(
        requestBody: CreatePeriodRequest,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/periodes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listPeriodes1(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes',
        });
    }
    /**
     * @param requestBody
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static createPeriode1(
        requestBody: CreatePeriodRequest,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/periodes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param notificationId
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static readNotification(
        notificationId: string,
    ): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/notifications/{notificationId}/read',
            path: {
                'notificationId': notificationId,
            },
        });
    }
    /**
     * @param notificationId
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static readNotification1(
        notificationId: string,
    ): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/notifications/{notificationId}/read',
            path: {
                'notificationId': notificationId,
            },
        });
    }
    /**
     * @param fixedAssetId
     * @returns any OK
     * @throws ApiError
     */
    public static generateDepreciationSchedule(
        fixedAssetId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/immobilisations/{fixedAssetId}/generate-schedule',
            path: {
                'fixedAssetId': fixedAssetId,
            },
        });
    }
    /**
     * @param fixedAssetId
     * @returns any OK
     * @throws ApiError
     */
    public static generateDepreciationSchedule1(
        fixedAssetId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/immobilisations/{fixedAssetId}/generate-schedule',
            path: {
                'fixedAssetId': fixedAssetId,
            },
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static postDepreciation(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/immobilisations/post-depreciation',
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static postDepreciation1(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/immobilisations/post-depreciation',
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static listImmobilisations(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/immobilisations',
        });
    }
    /**
     * @param requestBody
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static createImmobilisation(
        requestBody: CreateFixedAssetRequest,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/immobilisations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static listImmobilisations1(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/immobilisations',
        });
    }
    /**
     * @param requestBody
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static createImmobilisation1(
        requestBody: CreateFixedAssetRequest,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/immobilisations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param fiscalYearId
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static closeExercice(
        fiscalYearId: string,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/exercices/{fiscalYearId}/close',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static closeExercice1(
        fiscalYearId: string,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/exercices/{fiscalYearId}/close',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static listExercices(): CancelablePromise<Array<FiscalYearView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exercices',
        });
    }
    /**
     * @param requestBody
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static createExercice(
        requestBody: CreateFiscalYearRequest,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/exercices',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static listExercices1(): CancelablePromise<Array<FiscalYearView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exercices',
        });
    }
    /**
     * @param requestBody
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static createExercice1(
        requestBody: CreateFiscalYearRequest,
    ): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/exercices',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param formData
     * @param targetType
     * @param targetId
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static uploadAttachmentMultipart(
        formData: {
            file: Blob;
        },
        targetType?: string,
        targetId?: string,
    ): CancelablePromise<AttachmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/attachments/upload',
            query: {
                'targetType': targetType,
                'targetId': targetId,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param formData
     * @param targetType
     * @param targetId
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static uploadAttachmentMultipart1(
        formData: {
            file: Blob;
        },
        targetType?: string,
        targetId?: string,
    ): CancelablePromise<AttachmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/attachments/upload',
            query: {
                'targetType': targetType,
                'targetId': targetId,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static debugSync(): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/debug/sync/test',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static debugRedisGet(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/debug/redis/test',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static debugRedisPost(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/debug/redis/test',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static debugKafka(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/debug/kafka/test',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static clearRedis(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/sync/redis/clear',
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static syncElasticsearch(): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/sync/elasticsearch',
        });
    }
    /**
     * @param periodeId
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static closeMonthly(
        periodeId: string,
    ): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/cloture/mensuelle/{periodeId}',
            path: {
                'periodeId': periodeId,
            },
        });
    }
    /**
     * @param periodeId
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static cancelClosing(
        periodeId: string,
    ): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/cloture/annuler/{periodeId}',
            path: {
                'periodeId': periodeId,
            },
        });
    }
    /**
     * @param declarationId
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static getTaxDeclaration(
        declarationId: string,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/tax-declarations/{declarationId}',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @param declarationId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTaxDeclaration(
        declarationId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/tax-declarations/{declarationId}',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @param declarationId
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static getTaxDeclaration1(
        declarationId: string,
    ): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/tax-declarations/{declarationId}',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @param declarationId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTaxDeclaration1(
        declarationId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/tax-declarations/{declarationId}',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @param type
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static listTaxDeclarationsByType(
        type: string,
    ): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/tax-declarations/type/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @param type
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static listTaxDeclarationsByType1(
        type: string,
    ): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/tax-declarations/type/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @param query
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static searchTaxDeclarations(
        query: string,
    ): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/tax-declarations/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @param query
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static searchTaxDeclarations1(
        query: string,
    ): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/tax-declarations/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static grandLivrePdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/grand-livre/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static grandLivrePdf3(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/grand-livre/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static compteResultatPdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/compte-resultat/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static compteResultatPdf3(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/compte-resultat/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static bilanPdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/bilan/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static bilanPdf3(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/bilan/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static balancePdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/balance/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static balancePdf3(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/balance/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param startDate
     * @param endDate
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static periodesByRange(
        startDate: string,
        endDate: string,
    ): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes/range',
            query: {
                'startDate': startDate,
                'endDate': endDate,
            },
        });
    }
    /**
     * @param startDate
     * @param endDate
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static periodesByRange1(
        startDate: string,
        endDate: string,
    ): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes/range',
            query: {
                'startDate': startDate,
                'endDate': endDate,
            },
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static nonClosedPeriodes(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes/non-closed',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static nonClosedPeriodes1(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes/non-closed',
        });
    }
    /**
     * @param code
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriodeByCode(
        code: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes/code/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @param code
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriodeByCode1(
        code: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes/code/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @param date
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriodeByDate(
        date: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periodes/by-date',
            query: {
                'date': date,
            },
        });
    }
    /**
     * @param date
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static getPeriodeByDate1(
        date: string,
    ): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periodes/by-date',
            query: {
                'date': date,
            },
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static unreadNotifications(): CancelablePromise<Array<NotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/notifications/unread',
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static unreadNotifications1(): CancelablePromise<Array<NotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/notifications/unread',
        });
    }
    /**
     * @param fixedAssetId
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static getImmobilisation(
        fixedAssetId: string,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/immobilisations/{fixedAssetId}',
            path: {
                'fixedAssetId': fixedAssetId,
            },
        });
    }
    /**
     * @param fixedAssetId
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static getImmobilisation1(
        fixedAssetId: string,
    ): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/immobilisations/{fixedAssetId}',
            path: {
                'fixedAssetId': fixedAssetId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listExercicePeriodes(
        fiscalYearId: string,
    ): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exercices/{fiscalYearId}/periodes',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @param fiscalYearId
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listExercicePeriodes1(
        fiscalYearId: string,
    ): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exercices/{fiscalYearId}/periodes',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static activeExercice(): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exercices/active',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static activeExercice1(): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exercices/active',
        });
    }
    /**
     * @param fileName
     * @returns string OK
     * @throws ApiError
     */
    public static downloadAttachment(
        fileName: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/attachments/download/{fileName}',
            path: {
                'fileName': fileName,
            },
        });
    }
    /**
     * @param fileName
     * @returns string OK
     * @throws ApiError
     */
    public static downloadAttachment1(
        fileName: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/attachments/download/{fileName}',
            path: {
                'fileName': fileName,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static organizationInfo(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/debug/organization/info',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static syncStatus(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/sync/status',
        });
    }
    /**
     * @param periodeId
     * @returns any OK
     * @throws ApiError
     */
    public static closingStatus(
        periodeId: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/cloture/status/{periodeId}',
            path: {
                'periodeId': periodeId,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static resumeExecutif1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/resume-executif',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static resumeExecutifPdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/resume-executif/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static grandLivre1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/grand-livre',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static fluxTresorerie1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/flux-tresorerie',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns string OK
     * @throws ApiError
     */
    public static fluxTresoreriePdf2(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/flux-tresorerie/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static compteResultat1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/compte-resultat',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static bilan1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/bilan',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param dateDebut
     * @param dateFin
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static balance1(
        dateDebut: string,
        dateFin: string,
    ): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/rapport/balance',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @param key
     * @returns any OK
     * @throws ApiError
     */
    public static clearRedisKey(
        key: string,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/debug/redis/clear/{key}',
            path: {
                'key': key,
            },
        });
    }
}
