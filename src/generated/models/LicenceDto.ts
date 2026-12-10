/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LicenceDto = {
    licenceId?: number | string;
    organizationId?: number | string;
    licenceToken?: string | null;
    maxAccounts?: number | string | null;
    maxAssets?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireTime?: number | null;
    isExpired?: boolean | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expiredTime?: number | null;
    isEnabled?: boolean;
    description?: string | null;
};

