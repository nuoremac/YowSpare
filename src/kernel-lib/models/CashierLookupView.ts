/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CashierProfileView } from './CashierProfileView';
import type { CounterpartyView } from './CounterpartyView';
import type { KernelAgencyView } from './KernelAgencyView';
import type { KernelOrganizationView } from './KernelOrganizationView';
import type { WalletAccountView } from './WalletAccountView';
export type CashierLookupView = {
    organizations?: Array<KernelOrganizationView>;
    agencies?: Array<KernelAgencyView>;
    cashiers?: Array<CashierProfileView>;
    accounts?: Array<WalletAccountView>;
    customers?: Array<CounterpartyView>;
};

