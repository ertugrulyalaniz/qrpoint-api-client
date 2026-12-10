/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LicencedModuleDto = {
    licencedModuleId?: number | string;
    organizationId?: number | string;
    licenceId?: number | string;
    moduleId?: number | string;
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
};

