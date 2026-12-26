/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiCommandRequestOfExecuteWorkflowActionOpsData } from '../models/ApiCommandRequestOfExecuteWorkflowActionOpsData';
import type { ApiQueryRequestOfGetWorkflowStateOpsData } from '../models/ApiQueryRequestOfGetWorkflowStateOpsData';
import type { ApiResponseOfWorkflowIssueStateResult } from '../models/ApiResponseOfWorkflowIssueStateResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OpsWorkflowService {
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfWorkflowIssueStateResult OK
     * @throws ApiError
     */
    public static postApiOpsWorkflowGetState(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiQueryRequestOfGetWorkflowStateOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfWorkflowIssueStateResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/workflow/getState',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                403: `Forbidden`,
            },
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfWorkflowIssueStateResult OK
     * @throws ApiError
     */
    public static postApiOpsWorkflowExecute(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfExecuteWorkflowActionOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfWorkflowIssueStateResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/workflow/execute',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                403: `Forbidden`,
                409: `Conflict`,
            },
        });
    }
}
