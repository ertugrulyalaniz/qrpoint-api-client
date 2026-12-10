/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ItemOrderDto = {
    itemOrderId?: number | string;
    orderNo?: string;
    organizationId?: number | string;
    accountId?: number | string;
    itemCartId?: number | string | null;
    itemOrderStatusId?: number | string;
    currencyCode?: string;
    subtotal?: number | string;
    discountTotal?: number | string;
    taxTotal?: number | string;
    grandTotal?: number | string;
    billingAddressId?: number | string | null;
    shippingAddressId?: number | string | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    orderedAt?: number;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    approvedAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    cancelledAt?: number | null;
    /**
     * Unix timestamp in seconds (JSON integer). ISO 8601 strings and milliseconds are not supported.
     */
    completedAt?: number | null;
    isEnabled?: boolean;
    description?: string | null;
};

