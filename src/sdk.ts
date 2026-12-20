import { ApiClient, ClientOptions } from "./core/client";
import { createBarcodeEndpoints } from "./endpoints/barcodes";
import { createCustomsEndpoints } from "./endpoints/customs";
import { createPriceEndpoints } from "./endpoints/prices";
import { createProductsEndpoints } from "./endpoints/products";
import { createTokenEndpoints } from "./endpoints/tokens";

export function createSdk(options: ClientOptions) {
    const client = new ApiClient(options);

    return {
        client,
        products: createProductsEndpoints(client),
        barcodes: createBarcodeEndpoints(client),
        prices: createPriceEndpoints(client),
        customs: createCustomsEndpoints(client),
        tokens: createTokenEndpoints(client),
    };
}