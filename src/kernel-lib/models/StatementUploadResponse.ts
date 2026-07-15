/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankStatementResponse } from './BankStatementResponse';
import type { StatementLineResponse } from './StatementLineResponse';
export type StatementUploadResponse = {
    statement?: BankStatementResponse;
    linesImported?: number;
    lines?: Array<StatementLineResponse>;
};

