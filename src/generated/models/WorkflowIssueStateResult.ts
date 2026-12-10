/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WorkflowActionOption } from './WorkflowActionOption';
export type WorkflowIssueStateResult = {
    issueId: number | string;
    workflowId: number | string;
    stateId: number | string;
    stateName: string;
    promptText: string | null;
    isFinal: boolean;
    historyId: number | string;
    actions: Array<WorkflowActionOption>;
};

