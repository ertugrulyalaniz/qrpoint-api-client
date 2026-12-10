/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateIssueOpsData = {
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    issueTime: number;
    issueKindId: number | string;
    issueTypeId: number | string;
    creationModeId: number | string;
    occurrenceTypeId: number | string;
    organizationId: number | string;
    shiftId: number | string | null;
    locationId: number | string | null;
    pointId: number | string | null;
    assetId: number | string | null;
    statusId: number | string;
    isEnabled: boolean;
    demandId: number | string | null;
    assignedTo: number | string | null;
    isApprovalRequired: boolean | null;
    faultId?: number | string | null;
    comment?: string | null;
    attachments?: any[] | null;
};

