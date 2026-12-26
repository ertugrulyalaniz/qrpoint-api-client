/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfPictureResult } from '../models/ApiResponseOfPictureResult';
import type { FileContentResult } from '../models/FileContentResult';
import type { IFormFile } from '../models/IFormFile';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProfilePictureService {
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param formData
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns ApiResponseOfPictureResult OK
     * @throws ApiError
     */
    public static postApiProfilePicture(
        xClientId: string,
        formData: {
            file?: IFormFile;
        },
        acceptLanguage?: string,
    ): CancelablePromise<ApiResponseOfPictureResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/profile/picture',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param size
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns FileContentResult OK
     * @throws ApiError
     */
    public static getApiProfilePicture(
        xClientId: string,
        size?: number | string,
        acceptLanguage?: string,
    ): CancelablePromise<FileContentResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/picture',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
            },
            query: {
                'size': size,
            },
        });
    }
    /**
     * @param xClientId İstemci Kimliği (Zorunlu)
     * @param acceptLanguage pass the locale here: examples like => tr,en, en-US
     * @returns any OK
     * @throws ApiError
     */
    public static deleteApiProfilePicture(
        xClientId: string,
        acceptLanguage?: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/profile/picture',
            headers: {
                'accept-language': acceptLanguage,
                'x-client-id': xClientId,
            },
        });
    }
}
