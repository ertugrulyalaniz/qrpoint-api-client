/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type MaintenancePlanDto = {
    organizationId?: number | string;
    maintenancePlanId?: number | string;
    maintenancePlanName?: string;
    assetId?: number | string;
    periodId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    startDate?: number;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    lastScheduledDate?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    nextScheduledDate?: number | null;
    isEnabled?: boolean;
    description?: string | null;
};

