/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NotificationDto = {
    notificationId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    notificationDate?: number;
    heading?: string;
    content?: string;
    linkUrl?: string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireDate?: number | null;
    isActive?: boolean;
};

