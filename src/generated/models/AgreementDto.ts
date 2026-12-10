/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AgreementDto = {
    agreementId?: number | string;
    agreementTypeId?: number | string;
    userId?: number | string;
    accountId?: number | string;
    isEnabled?: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireTime?: number;
    isExpired?: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expiredTime?: number | null;
    approved?: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    approvedTime?: number | null;
};

