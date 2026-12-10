/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueChecklistDto = {
    issueChecklistId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    completedAt?: number | null;
    issueId?: number | string;
    checklistId?: number | string;
    isCompleted?: boolean;
    completedBy?: number | string | null;
    notes?: string | null;
    isEnabled?: boolean;
};

