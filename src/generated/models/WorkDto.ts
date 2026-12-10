/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type WorkDto = {
    workId?: number | string;
    organizationId?: number | string;
    shiftId?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    plannedStartTime?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    plannedEndTime?: number | null;
    shiftSupervisorId?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    startedAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    completedAt?: number | null;
    isEnabled?: boolean;
    comment?: string | null;
    plannedDuration?: string | null;
    actualDuration?: string | null;
    efficiency?: number | string | null;
    qualityScore?: number | string | null;
};

