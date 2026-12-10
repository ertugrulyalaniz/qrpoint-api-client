/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UserInvitationDto = {
    userInvitationId?: number | string;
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
};

