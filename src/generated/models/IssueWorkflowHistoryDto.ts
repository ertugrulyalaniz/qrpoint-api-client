/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueWorkflowHistoryDto = {
    issueWorkflowHistoryId?: number | string;
    issueId?: number | string;
    workflowActionId?: number | string | null;
    fromStateId?: number | string | null;
    toStateId?: number | string | null;
    assignmentTypeId?: number | string | null;
    fromAssignedTo?: number | string | null;
    toAssignedTo?: number | string | null;
    isEnabled?: boolean;
    isDeleted?: boolean;
    description?: string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    createdAt?: number | null;
    createdBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    updatedAt?: number | null;
    updatedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    deletedAt?: number | null;
    deletedBy?: number | string | null;
};

