/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueDto = {
    issueId?: number | string;
    issueTime?: any;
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
    assetId?: number | string;
    demandId?: number | string | null;
    assignedTo?: number | string | null;
    openedBy?: number | string | null;
    isApprovalRequired?: boolean;
    approvedBy?: number | string | null;
    startedBy?: number | string | null;
    completedBy?: number | string | null;
    cancelledBy?: number | string | null;
    scheduledTime?: any;
    expireDuration?: string | null;
    plannedDuration?: string | null;
    actualDuration?: string | null;
    startedAt?: any;
    completedAt?: any;
    cancelledAt?: any;
    postponedAt?: any;
    statusId?: number | string;
    isEnabled?: boolean;
    efficiency?: number | string | null;
    qualityScore?: number | string | null;
    comment?: string | null;
    cancellationReason?: string | null;
    postponedReason?: string | null;
};

