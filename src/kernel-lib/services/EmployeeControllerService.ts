/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddContractRequest } from '../models/AddContractRequest';
import type { AddDependentRequest } from '../models/AddDependentRequest';
import type { AddEmergencyContactRequest } from '../models/AddEmergencyContactRequest';
import type { ApiResponseBoolean } from '../models/ApiResponseBoolean';
import type { ApiResponseContractResponse } from '../models/ApiResponseContractResponse';
import type { ApiResponseDependentResponse } from '../models/ApiResponseDependentResponse';
import type { ApiResponseEmergencyContactResponse } from '../models/ApiResponseEmergencyContactResponse';
import type { ApiResponseEmployeeMembershipResponse } from '../models/ApiResponseEmployeeMembershipResponse';
import type { ApiResponseEmployeeProfileResponse } from '../models/ApiResponseEmployeeProfileResponse';
import type { ApiResponseEmployeeResponse } from '../models/ApiResponseEmployeeResponse';
import type { ApiResponseListContractResponse } from '../models/ApiResponseListContractResponse';
import type { ApiResponseListDependentResponse } from '../models/ApiResponseListDependentResponse';
import type { ApiResponseListEmergencyContactResponse } from '../models/ApiResponseListEmergencyContactResponse';
import type { ApiResponseListEmployeeMembershipResponse } from '../models/ApiResponseListEmployeeMembershipResponse';
import type { ApiResponseListEmployeeResponse } from '../models/ApiResponseListEmployeeResponse';
import type { ApiResponseListLeaveBalanceResponse } from '../models/ApiResponseListLeaveBalanceResponse';
import type { ApiResponseListOrganizationRoleResponse } from '../models/ApiResponseListOrganizationRoleResponse';
import type { ApiResponseListTimelineEventResponse } from '../models/ApiResponseListTimelineEventResponse';
import type { ApiResponsePersonalInfoResponse } from '../models/ApiResponsePersonalInfoResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateEmployeeRequest } from '../models/CreateEmployeeRequest';
import type { InviteEmployeeRequest } from '../models/InviteEmployeeRequest';
import type { RenewContractRequest } from '../models/RenewContractRequest';
import type { SetEmployeePhotoRequest } from '../models/SetEmployeePhotoRequest';
import type { SuspendRequest } from '../models/SuspendRequest';
import type { TerminateContractRequest } from '../models/TerminateContractRequest';
import type { TerminateEmployeeRequest } from '../models/TerminateEmployeeRequest';
import type { UpdateEmergencyContactRequest } from '../models/UpdateEmergencyContactRequest';
import type { UpdateEmployeeMembershipRequest } from '../models/UpdateEmployeeMembershipRequest';
import type { UpdateEmployeeRequest } from '../models/UpdateEmployeeRequest';
import type { UpsertPersonalInfoRequest } from '../models/UpsertPersonalInfoRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeControllerService {
    /**
     * @param employeeId
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static getEmployee(
        employeeId: string,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static updateEmployee(
        employeeId: string,
        requestBody: UpdateEmployeeRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static terminateEmployee(
        employeeId: string,
        requestBody: TerminateEmployeeRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/terminate',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static suspendEmployee(
        employeeId: string,
        requestBody: SuspendRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/suspend',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static reactivateEmployee(
        employeeId: string,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/reactivate',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static setEmployeePhoto(
        employeeId: string,
        requestBody: SetEmployeePhotoRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/photo',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponsePersonalInfoResponse OK
     * @throws ApiError
     */
    public static getPersonalInfo(
        employeeId: string,
    ): CancelablePromise<ApiResponsePersonalInfoResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/personal-info',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponsePersonalInfoResponse OK
     * @throws ApiError
     */
    public static upsertPersonalInfo(
        employeeId: string,
        requestBody: UpsertPersonalInfoRequest,
    ): CancelablePromise<ApiResponsePersonalInfoResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/personal-info',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param contractId
     * @param requestBody
     * @returns ApiResponseContractResponse OK
     * @throws ApiError
     */
    public static terminateContract(
        employeeId: string,
        contractId: string,
        requestBody: TerminateContractRequest,
    ): CancelablePromise<ApiResponseContractResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/contracts/{contractId}/terminate',
            path: {
                'employeeId': employeeId,
                'contractId': contractId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static setOwnEmployeePhoto(
        requestBody: SetEmployeePhotoRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/me/photo',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param membershipId
     * @param requestBody
     * @returns ApiResponseEmployeeMembershipResponse OK
     * @throws ApiError
     */
    public static updateEmployee1(
        membershipId: string,
        requestBody: UpdateEmployeeMembershipRequest,
    ): CancelablePromise<ApiResponseEmployeeMembershipResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/employees/{membershipId}',
            path: {
                'membershipId': membershipId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param membershipId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static removeEmployee(
        membershipId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/employees/{membershipId}',
            path: {
                'membershipId': membershipId,
            },
        });
    }
    /**
     * @param organizationId
     * @param agencyId
     * @returns ApiResponseListEmployeeResponse OK
     * @throws ApiError
     */
    public static listEmployees(
        organizationId: string,
        agencyId?: string,
    ): CancelablePromise<ApiResponseListEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static createEmployee(
        requestBody: CreateEmployeeRequest,
    ): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListEmergencyContactResponse OK
     * @throws ApiError
     */
    public static getEmergencyContacts(
        employeeId: string,
    ): CancelablePromise<ApiResponseListEmergencyContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/emergency-contacts',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseEmergencyContactResponse OK
     * @throws ApiError
     */
    public static addEmergencyContact(
        employeeId: string,
        requestBody: AddEmergencyContactRequest,
    ): CancelablePromise<ApiResponseEmergencyContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/emergency-contacts',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListDependentResponse OK
     * @throws ApiError
     */
    public static getDependents(
        employeeId: string,
    ): CancelablePromise<ApiResponseListDependentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/dependents',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseDependentResponse OK
     * @throws ApiError
     */
    public static addDependent(
        employeeId: string,
        requestBody: AddDependentRequest,
    ): CancelablePromise<ApiResponseDependentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/dependents',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListContractResponse OK
     * @throws ApiError
     */
    public static getContracts(
        employeeId: string,
    ): CancelablePromise<ApiResponseListContractResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/contracts',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param requestBody
     * @returns ApiResponseContractResponse OK
     * @throws ApiError
     */
    public static addContract(
        employeeId: string,
        requestBody: AddContractRequest,
    ): CancelablePromise<ApiResponseContractResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/contracts',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param contractId
     * @param requestBody
     * @returns ApiResponseContractResponse OK
     * @throws ApiError
     */
    public static renewContract(
        employeeId: string,
        contractId: string,
        requestBody: RenewContractRequest,
    ): CancelablePromise<ApiResponseContractResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/contracts/{contractId}/renew',
            path: {
                'employeeId': employeeId,
                'contractId': contractId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param organizationId
     * @param requestBody
     * @returns ApiResponseEmployeeMembershipResponse OK
     * @throws ApiError
     */
    public static inviteEmployee(
        organizationId: string,
        requestBody: InviteEmployeeRequest,
    ): CancelablePromise<ApiResponseEmployeeMembershipResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/employees/invite',
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @param contactId
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteEmergencyContact(
        employeeId: string,
        contactId: string,
    ): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/hrm/employees/{employeeId}/emergency-contacts/{contactId}',
            path: {
                'employeeId': employeeId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @param employeeId
     * @param contactId
     * @param requestBody
     * @returns ApiResponseEmergencyContactResponse OK
     * @throws ApiError
     */
    public static updateEmergencyContact(
        employeeId: string,
        contactId: string,
        requestBody: UpdateEmergencyContactRequest,
    ): CancelablePromise<ApiResponseEmergencyContactResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/hrm/employees/{employeeId}/emergency-contacts/{contactId}',
            path: {
                'employeeId': employeeId,
                'contactId': contactId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseListTimelineEventResponse OK
     * @throws ApiError
     */
    public static getEmployeeTimeline(
        employeeId: string,
    ): CancelablePromise<ApiResponseListTimelineEventResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/timeline',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @returns ApiResponseEmployeeProfileResponse OK
     * @throws ApiError
     */
    public static getEmployeeProfile(
        employeeId: string,
    ): CancelablePromise<ApiResponseEmployeeProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/profile',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @param employeeId
     * @param annee
     * @returns ApiResponseListLeaveBalanceResponse OK
     * @throws ApiError
     */
    public static getLeaveBalances(
        employeeId: string,
        annee: number,
    ): CancelablePromise<ApiResponseListLeaveBalanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/leave-balances',
            path: {
                'employeeId': employeeId,
            },
            query: {
                'annee': annee,
            },
        });
    }
    /**
     * @param employeeId
     * @param contractId
     * @returns ApiResponseContractResponse OK
     * @throws ApiError
     */
    public static getContract(
        employeeId: string,
        contractId: string,
    ): CancelablePromise<ApiResponseContractResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/contracts/{contractId}',
            path: {
                'employeeId': employeeId,
                'contractId': contractId,
            },
        });
    }
    /**
     * @param value
     * @returns ApiResponseBoolean OK
     * @throws ApiError
     */
    public static checkCnpsAvailability(
        value: string,
    ): CancelablePromise<ApiResponseBoolean> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/check-cnps',
            query: {
                'value': value,
            },
        });
    }
    /**
     * @param organizationId
     * @returns ApiResponseListEmployeeMembershipResponse OK
     * @throws ApiError
     */
    public static listEmployees1(
        organizationId: string,
    ): CancelablePromise<ApiResponseListEmployeeMembershipResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/employees',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListOrganizationRoleResponse OK
     * @throws ApiError
     */
    public static listRoles2(): CancelablePromise<ApiResponseListOrganizationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/employees/roles',
        });
    }
}
