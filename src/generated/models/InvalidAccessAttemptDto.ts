/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type InvalidAccessAttemptDto = {
    invalidAccessAttemptId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    attemptTime?: number;
    deviceCode?: string;
    platform?: string;
    phoneNumber?: string;
    ipAddress?: string;
    attemptCount?: number | string;
    reasonId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireTime?: number;
    isExpired?: boolean;
};

