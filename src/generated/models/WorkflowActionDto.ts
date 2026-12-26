/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type WorkflowActionDto = {
    workflowActionId?: number | string;
    stateId?: number | string;
    workflowActionName?: string;
    toStateId?: number | string | null;
    assignmentTypeId?: number | string | null;
    seqNo?: number | string;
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

