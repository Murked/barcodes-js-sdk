import { ApiClient } from "../core/client";
import {
    PriceBatchQuery,
    PriceBatchResponse,
    PriceHistoryQuery,
    PriceHistoryResponse,
    PriceLookupQuery,
    PriceLookupResponse,
} from "../types";

function normalizePriceQuery(query?: PriceLookupQuery) {
    if (!query) {
        return undefined;
    }

    return {
        ...query,
        sites: Array.isArray(query.sites) ? query.sites.join(",") : query.sites,
        market: Array.isArray(query.market) ? query.market.join(",") : query.market,
    };
}

export function createPriceEndpoints(client: ApiClient) {
    return {
        byStyleCode(styleCode: string, query?: PriceLookupQuery) {
            const encoded = encodeURIComponent(styleCode);
            return client.get<PriceLookupResponse>(`/prices/${encoded}`, normalizePriceQuery(query));
        },

        byBarcode(barcode: string, query?: PriceLookupQuery) {
            const encoded = encodeURIComponent(barcode);
            return client.get<PriceLookupResponse>(`/prices/barcode/${encoded}`, normalizePriceQuery(query));
        },

        batch(styleCodes: string[], query?: PriceBatchQuery) {
            const normalized = normalizePriceQuery(query);
            return client.post<PriceBatchResponse>(`/prices/batch`, {
                style_codes: styleCodes,
                ...(normalized ?? {}),
            });
        },

        history(styleCode: string, query?: PriceHistoryQuery) {
            const encoded = encodeURIComponent(styleCode);
            const normalized = normalizePriceQuery(query);
            return client.get<PriceHistoryResponse>(`/prices/history/${encoded}`, {
                ...(normalized ?? {}),
                ...(query?.days !== undefined ? { days: query.days } : {}),
                ...(query?.size !== undefined ? { size: query.size } : {}),
            });
        },
    };
}
