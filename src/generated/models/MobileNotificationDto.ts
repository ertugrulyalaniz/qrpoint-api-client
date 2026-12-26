/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonElement } from './JsonElement';
export type MobileNotificationDto = {
    notificationId: number | string;
    notificationRecipientId: number | string;
    isRead: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    notificationDate: number;
    heading: string;
    content: string;
    notificationTypeId: number | string | null;
    type: string | null;
    data: (null | JsonElement);
    linkUrl: string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expireDate: number | null;
    isActive: boolean;
    issueId?: number | string | null;
};

