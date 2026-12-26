/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueDto = {
    issueId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    issueTime?: number;
    issueKindId?: number | string;
    issueTypeId?: number | string;
    issueCategoryId?: number | string | null;
    issueRuleId?: number | string | null;
    creationModeId?: number | string;
    occurrenceTypeId?: number | string;
    relatedIssueId?: number | string | null;
    organizationId?: number | string;
    shiftId?: number | string | null;
    locationId?: number | string | null;
    pointId?: number | string | null;
    assetId?: number | string | null;
    demandId?: number | string | null;
    faultId?: number | string | null;
    workflowId?: number | string | null;
    stateId?: number | string | null;
    openedBy?: number | string | null;
    assignedTo?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    assignedAt?: number | null;
    isApprovalRequired?: boolean;
    approvedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    approvedAt?: number | null;
    startedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    startedAt?: number | null;
    completedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    completedAt?: number | null;
    resetBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    resetAt?: number | null;
    resetReason?: string | null;
    restartBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    restartAt?: number | null;
    restartReason?: string | null;
    cancelledBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    cancelledAt?: number | null;
    cancellationReason?: string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    scheduledTime?: number | null;
    overdueAfter?: string | null;
    expireDuration?: string | null;
    plannedDuration?: string | null;
    actualDuration?: string | null;
    postponedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    postponedAt?: number | null;
    postponedReason?: string | null;
    rejectedBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    rejectedAt?: number | null;
    rejectedReason?: string | null;
    statusId?: number | string;
    isEnabled?: boolean;
    isDeleted?: boolean;
    efficiency?: number | string | null;
    qualityScore?: number | string | null;
    comment?: string | null;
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
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    responseDueAt?: number | null;
    isResponseOverdue?: boolean;
};

