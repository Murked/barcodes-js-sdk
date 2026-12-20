import { ApiClient } from "../core/client";
import {
    BarcodeBulkLookupOptions,
    BarcodeBulkLookupResponse,
    BarcodeLookupBySkuQuery,
    BarcodeLookupBySkuResponse,
    BarcodeLookupQuery,
    BarcodeLookupResponse,
} from "../types";

export function createBarcodeEndpoints(client: ApiClient) {
    return {
        lookup(barcode: string, query: BarcodeLookupQuery) {
            const encodedBarcode = encodeURIComponent(barcode);
            const fields =
                query.fields === "*"
                    ? "*"
                    : query.fields.map((value) => value.trim()).filter(Boolean).join(",");

            return client.get<BarcodeLookupResponse>(`/barcode/lookup/${encodedBarcode}`, {
                fields,
            });
        },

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
