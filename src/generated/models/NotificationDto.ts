/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonElement } from './JsonElement';
export type NotificationDto = {
    notificationId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    notificationDate?: number;
    notificationTypeId?: number | string | null;
    heading?: string;
    content?: string;
    data?: (null | JsonElement);
    linkUrl?: string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireDate?: number | null;
    isActive?: boolean;
    type?: string | null;
    issueId?: number | string | null;
};

