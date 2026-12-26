/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileContentResult } from '../models/FileContentResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProfileService {
    /**
     * @param accountId
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns FileContentResult OK
     * @throws ApiError
     */
    public static getApiProfilePictureByAccount(
        accountId: number,
        xClientId: string,
        xTenantId: string,
        acceptLanguage?: string,
    ): CancelablePromise<FileContentResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/picture/by-account/{accountId}',
            path: {
                'accountId': accountId,
            },
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            errors: {
                304: `Not Modified`,
                404: `Not Found`,
            },
        });
    }
    /**
     * @param accountId
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param xTenantId Tenant Kimliği (Zorunlu)
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns FileContentResult OK
     * @throws ApiError
     */
    public static getApiAccountsPicture(
        accountId: number,
        xClientId: string,
        xTenantId: string,
        acceptLanguage?: string,
    ): CancelablePromise<FileContentResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounts/{accountId}/picture',
            path: {
                'accountId': accountId,
            },
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
                'x-tenant-id': xTenantId,
            },
            errors: {
                304: `Not Modified`,
                404: `Not Found`,
            },
        });
    }
    /**
     * @param userId
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns FileContentResult OK
     * @throws ApiError
     */
    public static getApiProfilePictureByUser(
        userId: number,
        xClientId: string,
        acceptLanguage?: string,
    ): CancelablePromise<FileContentResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/picture/by-user/{userId}',
            path: {
                'userId': userId,
            },
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
            },
            errors: {
                304: `Not Modified`,
                403: `Forbidden`,
                404: `Not Found`,
            },
        });
    }
}
