/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueFeedbackDto = {
    issueFeedbackId?: number | string;
    issueId?: number | string;
    feedbackBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    feedbackAt?: number;
    feedbackScore?: number | string | null;
    comment?: string | null;
    isEnabled?: boolean;
};

