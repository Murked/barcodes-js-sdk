import { ApiClient } from "../core/client";
import {
    BarcodeBulkLookupOptions,
    BarcodeBulkLookupResponse,
    BarcodeLookupBySkuQuery,
    BarcodeLookupBySkuResponse,
    BarcodeLookupFullResponse,
    BarcodeLookupPartialResponse,
    BarcodeLookupQuery,
} from "../types";

export function createBarcodeEndpoints(client: ApiClient) {
    function lookup(barcode: string, query?: { fields: "*" }): Promise<BarcodeLookupFullResponse>;
    function lookup(barcode: string, query: BarcodeLookupQuery): Promise<BarcodeLookupPartialResponse>;
    function lookup(barcode: string, query: BarcodeLookupQuery = { fields: "*" }): Promise<unknown> {
        const fields =
            query.fields === "*"
                ? "*"
                : query.fields.map((value) => value.trim()).filter(Boolean).join(",");

        return client.get(`/barcode/lookup/${encodeURIComponent(barcode)}`, { fields });
    }

    return {
        lookup,

        lookupBulk(barcodes: string[], options?: BarcodeBulkLookupOptions) {
            const fields =
                !options?.fields || options.fields === "*"
                    ? "*"
                    : options.fields.map((value) => value.trim()).filter(Boolean).join(",");

            return client.post<BarcodeBulkLookupResponse>(`/barcode/lookup/bulk`, {
                barcodes,
                fields,
                ...(options?.show_data !== undefined ? { show_data: options.show_data } : {}),
            });
        },

        lookupBySku(styleCode: string, query?: BarcodeLookupBySkuQuery) {
            const encodedStyleCode = encodeURIComponent(styleCode);
            return client.get<BarcodeLookupBySkuResponse>(`/barcode/lookup/sku/${encodedStyleCode}`, query);
        },
    };
}
