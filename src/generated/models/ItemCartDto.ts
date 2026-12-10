/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ItemCartDto = {
    itemCartId?: number | string;
    cartNo?: string;
    organizationId?: number | string;
    accountId?: number | string;
    itemCartStatusId?: number | string;
    currencyCode?: string;
    subtotal?: number | string;
    discountTotal?: number | string;
    taxTotal?: number | string;
    grandTotal?: number | string;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    expiresAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    checkedOutAt?: number | null;
    isEnabled?: boolean;
    description?: string | null;
};

