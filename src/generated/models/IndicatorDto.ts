/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { IssueDto } from './IssueDto';
export type IndicatorDto = {
    totalIssueCount: number | string;
    inProgressIssueCount: number | string;
    overdueIssueCount: number | string;
    completedIssueCount: number | string;
    assetCount: number | string;
    deviceCount: number | string;
    locationCount: number | string;
    accountCount: number | string;
    completionRate: number | string;
    slaComplianceRate: number | string;
    lastIssues: Array<IssueDto>;
};

