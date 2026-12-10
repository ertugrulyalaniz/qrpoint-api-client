/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueDto = {
    issueId?: number | string;
    stateId?: number | string | null;
    workflowId?: number | string | null;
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
    pointId?: number | string | null;
    locationId?: number | string | null;
    assetId?: number | string | null;
    demandId?: number | string | null;
    faultId?: number | string | null;
    assignedTo?: number | string | null;
    openedBy?: number | string | null;
    isApprovalRequired?: boolean;
    approvedBy?: number | string | null;
    startedBy?: number | string | null;
    completedBy?: number | string | null;
    resetBy?: number | string | null;
    restartBy?: number | string | null;
    cancelledBy?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    scheduledTime?: number | null;
    overdueAfter?: string | null;
    expireDuration?: string | null;
    plannedDuration?: string | null;
    actualDuration?: string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    startedAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    completedAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    cancelledAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    resetAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    restartAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    postponedAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    responseDueAt?: number | null;
    isResponseOverdue?: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    rejectedAt?: number | null;
    statusId?: number | string;
    isEnabled?: boolean;
    efficiency?: number | string | null;
    qualityScore?: number | string | null;
    comment?: string | null;
    cancellationReason?: string | null;
    resetReason?: string | null;
    restartReason?: string | null;
    postponedReason?: string | null;
    rejectedReason?: string | null;
};

