/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type IssueRuleDto = {
    issueRuleId?: number | string;
    organizationId?: number | string;
    templateId?: number | string;
    triggerTypeId?: number | string;
    cronExpression?: string | null;
    expireDuration?: string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    lastRunAt?: number | null;
    isEnabled?: boolean;
};

