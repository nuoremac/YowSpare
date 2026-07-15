/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssignCashRegisterRequest } from '../models/AssignCashRegisterRequest';
import type { BillView } from '../models/BillView';
import type { CashAuditEntryView } from '../models/CashAuditEntryView';
import type { CashDashboardView } from '../models/CashDashboardView';
import type { CashDocumentView } from '../models/CashDocumentView';
import type { CashierAssignmentView } from '../models/CashierAssignmentView';
import type { CashierLookupView } from '../models/CashierLookupView';
import type { CashierProfileView } from '../models/CashierProfileView';
import type { CashierSessionView } from '../models/CashierSessionView';
import type { CashMovementView } from '../models/CashMovementView';
import type { CashNotificationView } from '../models/CashNotificationView';
import type { CashReconciliationView } from '../models/CashReconciliationView';
import type { CashRegisterView } from '../models/CashRegisterView';
import type { CashReportView } from '../models/CashReportView';
import type { CloseSessionRequest } from '../models/CloseSessionRequest';
import type { CreateAssignmentRequest } from '../models/CreateAssignmentRequest';
import type { CreateAuditEntryRequest } from '../models/CreateAuditEntryRequest';
import type { CreateBillRequest } from '../models/CreateBillRequest';
import type { CreateCashierProfileRequest } from '../models/CreateCashierProfileRequest';
import type { CreateCashRegisterRequest } from '../models/CreateCashRegisterRequest';
import type { CreateFundRequest } from '../models/CreateFundRequest';
import type { CreateMovementRequest } from '../models/CreateMovementRequest';
import type { CreateNotificationRequest } from '../models/CreateNotificationRequest';
import type { CreateSessionRequest } from '../models/CreateSessionRequest';
import type { DeleteAssignmentRequest } from '../models/DeleteAssignmentRequest';
import type { DenominationView } from '../models/DenominationView';
import type { FulfillFundRequestRequest } from '../models/FulfillFundRequestRequest';
import type { FundRequestView } from '../models/FundRequestView';
import type { JustifyReconciliationRequest } from '../models/JustifyReconciliationRequest';
import type { NotifyUnauthorizedRequest } from '../models/NotifyUnauthorizedRequest';
import type { P2PTransferRequest } from '../models/P2PTransferRequest';
import type { PayBillRequest } from '../models/PayBillRequest';
import type { ReviewReconciliationRequest } from '../models/ReviewReconciliationRequest';
import type { TransferRequest } from '../models/TransferRequest';
import type { UpdateCashierProfileRequest } from '../models/UpdateCashierProfileRequest';
import type { UpdateCashRegisterRequest } from '../models/UpdateCashRegisterRequest';
import type { UpdateMyProfileRequest } from '../models/UpdateMyProfileRequest';
import type { WalletAccountView } from '../models/WalletAccountView';
import type { WithdrawRequest } from '../models/WithdrawRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CashierOperationsControllerService {
    /**
     * @param cashierId
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateCashier(
        cashierId: string,
        requestBody: UpdateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param cashierId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashier(
        cashierId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
        });
    }
    /**
     * @param cashierId
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateCashier1(
        cashierId: string,
        requestBody: UpdateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param cashierId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashier1(
        cashierId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
        });
    }
    /**
     * @param adminId
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateAdmin(
        adminId: string,
        requestBody: UpdateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/admins/{adminId}',
            path: {
                'adminId': adminId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param adminId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteAdmin(
        adminId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/admins/{adminId}',
            path: {
                'adminId': adminId,
            },
        });
    }
    /**
     * @param principalEmail
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static selfProfile(
        principalEmail: string,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/self-profile',
            query: {
                'principalEmail': principalEmail,
            },
        });
    }
    /**
     * @param principalEmail
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateSelfProfile(
        principalEmail: string,
        requestBody: UpdateMyProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cashiers/self-profile',
            query: {
                'principalEmail': principalEmail,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param registerId
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static cashRegister(
        registerId: string,
    ): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @param registerId
     * @param requestBody
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static updateCashRegister(
        registerId: string,
        requestBody: UpdateCashRegisterRequest,
    ): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param registerId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashRegister(
        registerId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static cashiers(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/cashiers',
        });
    }
    /**
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static createCashier(
        requestBody: CreateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/cashiers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static cashiers1(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers',
        });
    }
    /**
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static createCashier1(
        requestBody: CreateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashiers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param billId
     * @returns BillView OK
     * @throws ApiError
     */
    public static syncLinkedBill(
        billId: string,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/bills/{billId}/sync-linked-service',
            path: {
                'billId': billId,
            },
        });
    }
    /**
     * @param billId
     * @returns BillView OK
     * @throws ApiError
     */
    public static syncLinkedBill1(
        billId: string,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/{billId}/sync-linked-service',
            path: {
                'billId': billId,
            },
        });
    }
    /**
     * @param invoiceId
     * @returns BillView OK
     * @throws ApiError
     */
    public static importAccountingInvoiceBill(
        invoiceId: string,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/bills/import/accounting-invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @param invoiceId
     * @returns BillView OK
     * @throws ApiError
     */
    public static importAccountingInvoiceBill1(
        invoiceId: string,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/import/accounting-invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns CashierAssignmentView OK
     * @throws ApiError
     */
    public static listCashierAgencyAssignments(): CancelablePromise<Array<CashierAssignmentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/cashier-agency-assignments',
        });
    }
    /**
     * @param requestBody
     * @returns CashierAssignmentView OK
     * @throws ApiError
     */
    public static createCashierAgencyAssignment(
        requestBody: CreateAssignmentRequest,
    ): CancelablePromise<CashierAssignmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admin/cashier-agency-assignments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashierAgencyAssignment(
        requestBody: DeleteAssignmentRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/admin/cashier-agency-assignments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierAssignmentView OK
     * @throws ApiError
     */
    public static listCashierAgencyAssignments1(): CancelablePromise<Array<CashierAssignmentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/assignments',
        });
    }
    /**
     * @param requestBody
     * @returns CashierAssignmentView OK
     * @throws ApiError
     */
    public static createCashierAgencyAssignment1(
        requestBody: CreateAssignmentRequest,
    ): CancelablePromise<CashierAssignmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admin/assignments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashierAgencyAssignment1(
        requestBody: DeleteAssignmentRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/admin/assignments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static admins(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/admins',
        });
    }
    /**
     * @param requestBody
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static createAdmin(
        requestBody: CreateCashierProfileRequest,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/admins',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static sessions(): CancelablePromise<Array<CashierSessionView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sessions',
        });
    }
    /**
     * @param requestBody
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static createSession(
        requestBody: CreateSessionRequest,
    ): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param sessionId
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static lockSession(
        sessionId: string,
    ): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions/{sessionId}/lock',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @param sessionId
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static unlockSession(
        sessionId: string,
    ): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/sessions/{sessionId}/lock',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @param sessionId
     * @param requestBody
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static closeSession(
        sessionId: string,
        requestBody: CloseSessionRequest,
    ): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions/{sessionId}/close',
            path: {
                'sessionId': sessionId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param sessionId
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static zReport(
        sessionId: string,
    ): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reports/z/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @param registerId
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportRegister(
        registerId: string,
    ): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reports/register/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @param reconciliationId
     * @param requestBody
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static review(
        reconciliationId: string,
        requestBody: ReviewReconciliationRequest,
    ): CancelablePromise<CashReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reconciliations/{reconciliationId}/review',
            path: {
                'reconciliationId': reconciliationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param reconciliationId
     * @param requestBody
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static justify(
        reconciliationId: string,
        requestBody: JustifyReconciliationRequest,
    ): CancelablePromise<CashReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reconciliations/{reconciliationId}/justify',
            path: {
                'reconciliationId': reconciliationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static notifyUnauthorized(
        requestBody: NotifyUnauthorizedRequest,
    ): CancelablePromise<CashNotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notify-unauthorized',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param movementId
     * @param accountId
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static attachMovementAccount(
        movementId: string,
        accountId: string,
    ): CancelablePromise<CashMovementView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/movements/{movementId}/account',
            path: {
                'movementId': movementId,
            },
            query: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static transferMovement(
        requestBody: CreateMovementRequest,
    ): CancelablePromise<CashMovementView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/movements/transfer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static testNotification(
        requestBody: CreateNotificationRequest,
    ): CancelablePromise<CashNotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/notifications/test',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static listFundRequests(): CancelablePromise<Array<FundRequestView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/fund-requests',
        });
    }
    /**
     * @param requestBody
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static createFundRequest(
        requestBody: CreateFundRequest,
    ): CancelablePromise<FundRequestView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/fund-requests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestId
     * @param requestBody
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static fulfillFundRequest(
        requestId: string,
        requestBody: FulfillFundRequestRequest,
    ): CancelablePromise<FundRequestView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/fund-requests/{requestId}/fund',
            path: {
                'requestId': requestId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static cashRegisters(): CancelablePromise<Array<CashRegisterView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cash-registers',
        });
    }
    /**
     * @param requestBody
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static createCashRegister(
        requestBody: CreateCashRegisterRequest,
    ): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cash-registers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param registerId
     * @param requestBody
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static assignCashRegister(
        registerId: string,
        requestBody: AssignCashRegisterRequest,
    ): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cash-registers/{registerId}/assign',
            path: {
                'registerId': registerId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static bills(): CancelablePromise<Array<BillView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bills',
        });
    }
    /**
     * @param requestBody
     * @returns BillView OK
     * @throws ApiError
     */
    public static createBill(
        requestBody: CreateBillRequest,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param billId
     * @param requestBody
     * @returns BillView OK
     * @throws ApiError
     */
    public static payBill(
        billId: string,
        requestBody: PayBillRequest,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/pay',
            query: {
                'billId': billId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashAuditEntryView OK
     * @throws ApiError
     */
    public static audit(): CancelablePromise<Array<CashAuditEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit',
        });
    }
    /**
     * @param requestBody
     * @returns CashAuditEntryView OK
     * @throws ApiError
     */
    public static manualAudit(
        requestBody: CreateAuditEntryRequest,
    ): CancelablePromise<CashAuditEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/audit',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static withdraw(
        requestBody: WithdrawRequest,
    ): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/withdraw',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static transfer(
        requestBody: TransferRequest,
    ): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/transfer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static transferP2P(
        requestBody: P2PTransferRequest,
    ): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/transfer-p2p',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashDashboardView OK
     * @throws ApiError
     */
    public static dashboard(): CancelablePromise<CashDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/dashboard/stats',
        });
    }
    /**
     * @returns CashDashboardView OK
     * @throws ApiError
     */
    public static dashboard1(): CancelablePromise<CashDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/dashboard/stat',
        });
    }
    /**
     * @param principalEmail
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static selfProfile1(
        principalEmail: string,
    ): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/profile',
            query: {
                'principalEmail': principalEmail,
            },
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static transactions(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transactions',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static recentTransactions(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transactions/recent',
        });
    }
    /**
     * @param sessionId
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static xReport(
        sessionId: string,
    ): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/x/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportTransactions(): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/transactions',
        });
    }
    /**
     * @param sessionId
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportSession(
        sessionId: string,
    ): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/session/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportAudit(): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/audit',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static organizationLookup(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/lookup/organization',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static customerLookup(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/lookup/customer',
        });
    }
    /**
     * @returns CashierLookupView OK
     * @throws ApiError
     */
    public static cashierLookup(): CancelablePromise<CashierLookupView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/lookup/cashier',
        });
    }
    /**
     * @returns CashierLookupView OK
     * @throws ApiError
     */
    public static adminLookup(): CancelablePromise<CashierLookupView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/lookup/admin',
        });
    }
    /**
     * @returns DenominationView OK
     * @throws ApiError
     */
    public static denominations(): CancelablePromise<Array<DenominationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/config/denominations',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static cashiersWithProfile(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/with-profile',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static availableCashiers(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/available',
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static cashierSessions(): CancelablePromise<Array<CashierSessionView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/sessions',
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static cashierReconciliations(): CancelablePromise<Array<CashReconciliationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/reconciliations',
        });
    }
    /**
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static notifications(): CancelablePromise<Array<CashNotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/notifications',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static movements(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/movements',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static cashierBills(): CancelablePromise<Array<BillView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/bills',
        });
    }
    /**
     * @param id
     * @returns BillView OK
     * @throws ApiError
     */
    public static cashierBill(
        id: string,
    ): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/bills/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static cashierAccounts(): CancelablePromise<Array<WalletAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/accounts',
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static adminReconciliations(): CancelablePromise<Array<CashReconciliationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/reconciliations',
        });
    }
    /**
     * @returns CashDocumentView OK
     * @throws ApiError
     */
    public static documents(): CancelablePromise<Array<CashDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/documents',
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static adminAccounts(): CancelablePromise<Array<WalletAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/accounts',
        });
    }
}
