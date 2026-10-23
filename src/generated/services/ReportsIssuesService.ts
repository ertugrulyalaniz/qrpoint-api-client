/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiCommandRequestOfEmptyDataAndEmptyOptions } from '../models/ApiCommandRequestOfEmptyDataAndEmptyOptions';
import type { ApiResponseOfGetCurrentIssuesResult } from '../models/ApiResponseOfGetCurrentIssuesResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReportsIssuesService {
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param requestBody
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfGetCurrentIssuesResult OK
     * @throws ApiError
     */
    public static postApiReportsIssuesGetCurrentIssues(
        xClientId: string,
        xTenantId: string,
        requestBody: ApiCommandRequestOfEmptyDataAndEmptyOptions,
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfGetCurrentIssuesResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reports/issues/get-current-issues',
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
            },
        });
    }
}
