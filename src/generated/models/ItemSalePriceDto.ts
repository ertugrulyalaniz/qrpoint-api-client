/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ItemSalePriceDto = {
    itemSalePriceId?: number | string;
    organizationId?: number | string;
    itemId?: number | string;
    currencyCode?: string;
    unitPrice?: number | string;
    vatRate?: number | string;
    isTaxIncluded?: boolean;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    startDate?: number;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    endDate?: number | null;
    isDefault?: boolean;
    priority?: number | string;
    isEnabled?: boolean;
    description?: string | null;
};

