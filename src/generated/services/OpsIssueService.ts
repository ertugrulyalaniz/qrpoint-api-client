/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiCommandRequestOfCancelIssueOpsData } from '../models/ApiCommandRequestOfCancelIssueOpsData';
import type { ApiCommandRequestOfCompleteIssueOpsData } from '../models/ApiCommandRequestOfCompleteIssueOpsData';
import type { ApiCommandRequestOfCreateIssueOpsData } from '../models/ApiCommandRequestOfCreateIssueOpsData';
import type { ApiCommandRequestOfStartIssueOpsData } from '../models/ApiCommandRequestOfStartIssueOpsData';
import type { ApiResponseOfCancelIssueOpsResult } from '../models/ApiResponseOfCancelIssueOpsResult';
import type { ApiResponseOfCompleteIssueOpsResult } from '../models/ApiResponseOfCompleteIssueOpsResult';
import type { ApiResponseOfCreateIssueOpsResult } from '../models/ApiResponseOfCreateIssueOpsResult';
import type { ApiResponseOfStartIssueOpsResult } from '../models/ApiResponseOfStartIssueOpsResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OpsIssueService {
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfCreateIssueOpsResult OK
     * @throws ApiError
     */
    public static postApiOpsIssueCreate(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfCreateIssueOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfCreateIssueOpsResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/issue/create',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                401: `Unauthorized`,
                404: `Not Found`,
            },
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfStartIssueOpsResult OK
     * @throws ApiError
     */
    public static postApiOpsIssueStart(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfStartIssueOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfStartIssueOpsResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/issue/start',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                401: `Unauthorized`,
                404: `Not Found`,
            },
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfCompleteIssueOpsResult OK
     * @throws ApiError
     */
    public static postApiOpsIssueComplete(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfCompleteIssueOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfCompleteIssueOpsResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/issue/complete',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                401: `Unauthorized`,
                404: `Not Found`,
            },
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfCancelIssueOpsResult OK
     * @throws ApiError
     */
    public static postApiOpsIssueCancel(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfCancelIssueOpsData,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfCancelIssueOpsResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/ops/issue/cancel',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                401: `Unauthorized`,
                404: `Not Found`,
            },
        });
    }
}
