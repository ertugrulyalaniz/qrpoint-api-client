/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type StorageItemDto = {
    storageItemId?: number | string;
    storageId?: number | string;
    itemTypeId?: number | string;
    itemGuid?: string;
    relativePath?: string;
    physicalFileName?: string;
    originalFileName?: string;
    contentType?: string;
    size?: number | string;
    isTemp?: boolean;
    isCommitted?: boolean;
    isEnabled?: boolean;
    description?: string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    createdAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    committedAt?: number | null;
};

