/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SmsOutboxDto = {
    smsOutboxId?: number | string;
    smsTo?: string;
    body?: string | null;
    maxTryCount?: number | string;
    tryCount?: number | string;
    statusId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    sendDate?: number | null;
    resultCode?: number | string | null;
    resultText?: string | null;
    timerId?: string | null;
    extensionData?: string | null;
};

