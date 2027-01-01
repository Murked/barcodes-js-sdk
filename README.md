# @barcodesgg/sdk

Official TypeScript SDK for the Barcodes.gg V2 API.

Use it to find a sneaker from a UPC, EAN or GTIN barcode, to look up a style code, and to read resale prices and price history.
You need an API token from [Barcodes.gg](https://barcodes.gg/sneaker-price-api). The full reference is in the [API documentation](https://barcodes.gg/guide/docs/introduction/).

## Installation

```bash
npm install @barcodesgg/sdk
```

Use version 1.2.0 or later. The npm packages before 1.2.0 have no built files, so an import fails. You can also install from GitHub:

```bash
npm install github:Murked/barcodes-js-sdk
```

## Quick start

```ts
import { createSdk } from "@barcodesgg/sdk";

const sdk = createSdk({
  apiKey: "YOUR_API_TOKEN",
});

const result = await sdk.products.search({
  query: "travis",
  results: 10,
  page: 1,
});

console.log(result.results);
```

The SDK targets:

- `https://barcodes.gg/api/v2/` (default)

`apiKey` is required.

You can optionally override just the prefix:

```ts
const sdk = createSdk({
  apiKey: "YOUR_API_TOKEN",
  apiPrefix: "/v2",
});
```

Client usage:

- `sdk.products.search(...)`
- `sdk.barcodes.lookup(...)` / `sdk.barcodes.lookupBulk(...)`
- `sdk.prices.byStyleCode(...)` / `sdk.prices.byBarcode(...)` / `sdk.prices.batch(...)` / `sdk.prices.history(...)`
- `sdk.prices.sold(...)` / `sdk.prices.soldFilters(...)`
- `sdk.customs.tariffs(...)` / `sdk.customs.estimate(...)`
- `sdk.tokens.usage()`
- `sdk.client.lastQuota` (`{ callsCost, callsRemaining }` parsed from `X-Calls-Cost` / `X-Calls-Remaining`)

## Endpoints

### Products

#### Search products

```ts
const response = await sdk.products.search({
  query: "jordan",
  results: 20,
  page: 1,
});
```

#### Bulk search by style code

```ts
const response = await sdk.products.searchBulk(
  { styleCodes: ["DZ5485-612", "HQ1772-100"] }
);
```

#### Lookup product by SKU

```ts
const response = await sdk.products.lookupBySku("DZ5485-612");
```

#### Lookup product by unique ID

```ts
const response = await sdk.products.lookupByUid("prod_123456");
```

#### Product details

```ts
const response = await sdk.products.details("DZ5485-612");
```

#### Upcoming products

```ts
const response = await sdk.products.upcoming({
  results: 25,
  page: 1,
});
```

#### Latest products

```ts
const response = await sdk.products.latest({
  page: 1,
  sort: "desc",
  release_date_search: true,
  release_date: "2026-03-29",
});
```

#### Product alternatives

```ts
const response = await sdk.products.alternatives("DZ5485-612");
```

### Images

The image endpoints live under /api (not /api/v2) and return raw image bytes.

- GET /api/image/{style_code}
- GET /api/image/uid/{product_unique_id}

Example fetch call:

```ts
const res = await fetch("https://barcodes.gg/api/image/uid/prod_123456", {
  headers: {
    Authorization: `Bearer ${process.env.BARCODES_API_KEY}`,
  },
});

if (!res.ok) {
  throw new Error(`Image lookup failed with status ${res.status}`);
}

const imageBytes = await res.arrayBuffer();
```

## Why UID Methods Exist

Some products can share the same SKU while still having meaningful differences (for example, color variants). In those cases, SKU-based lookups may not be specific enough.

Use product_unique_id from search responses when you need exact product targeting:

- Product lookup by UID: sdk.products.lookupByUid(productUniqueId)

This gives you a stable way to fetch the exact product payload and image for one specific variant.

### Barcodes

#### Lookup by barcode

```ts
const response = await sdk.barcodes.lookup("1234567890123", {
  fields: "*",
});
```

#### Lookup by barcode with custom fields

```ts
const response = await sdk.barcodes.lookup("1234567890123", {
  fields: ["product_name", "product_style_code", "barcode_value"],
});
```

#### Lookup barcodes by SKU

```ts
const response = await sdk.barcodes.lookupBySku("DZ5485-612", {
  sizerun: false,
  is_verified: true,
});
```

#### Bulk lookup up to 100 barcodes

```ts
const bulk = await sdk.barcodes.lookupBulk(
  ["0195245980597", "0196153939337"],
  { fields: "*" }
);
console.log(bulk.matched, bulk.calls_used, sdk.client.lastQuota);
```

### Prices

#### Resale prices by style code or barcode (StockX, Alias & EU marketplaces)

```ts
const prices = await sdk.prices.byStyleCode("DD1391-100", {
  sites: ["stockx", "alias", "laced"],
  market: "EU",
  currency: "EUR",
  seller_level: 2,
});

const byGtin = await sdk.prices.byBarcode("0195245980597", {
  sites: "all",
  currency: "EUR",
});
```

#### Batch cached prices (up to 25 SKUs) & price history (1–365 days)

```ts
const batch = await sdk.prices.batch(["DD1391-100", "DZ5485-612"], {
  sites: "stockx,alias",
});

const history = await sdk.prices.history("DD1391-100", {
  days: 90,
  size: "44",
});
```

### Customs (DE & GB duty/VAT estimator)

```ts
const tariffs = await sdk.customs.tariffs({ destination: "DE" });
const estimate = await sdk.customs.estimate({
  destination: "DE",
  item_value: 220,
  currency: "EUR",
  style_code: "DD1391-100",
});
```

#### eBay sold prices

`sold` searches the sold listings of 16 eBay sites. It works for every product, not only for sneakers.

```ts
const sold = await sdk.prices.sold({ q: "lego 75192", site: "de", condition: "new", min_price: 400, days: 30 });
console.log(sold.summary.median, sold.summary.currency, sold.summary.units_sold);
```

All parameters are in the [documentation of the sold search](https://barcodes.gg/guide/docs/api-instructions/sold-search/).

### Tokens

#### Token usage

```ts
const response = await sdk.tokens.usage();
console.log(response.usage.calls.remaining);
```

## Full script example

```ts
import { createSdk } from "@barcodesgg/sdk";

async function main() {
  const sdk = createSdk({
    apiKey: process.env.BARCODES_API_KEY || "YOUR_API_TOKEN",
  });

  const search = await sdk.products.search({
    query: "jordan",
    results: 10,
    page: 1,
  });
  console.log("search results:", search.results.length);

  const styleCode = search.results[0]?.product_style_code;
  if (!styleCode) {
    console.log("no style code found from search");
    return;
  }

  const details = await sdk.products.details(styleCode);
  console.log("product title:", details.product.title);

  const skuBarcodes = await sdk.barcodes.lookupBySku(styleCode, {
    is_verified: true,
  });
  console.log("barcode count:", skuBarcodes.barcodes.length);

  const usage = await sdk.tokens.usage();
  console.log("remaining calls:", usage.usage.calls.remaining);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

## Rate limits

Above the rate limit of your plan the API answers HTTP 429. The SDK throws `ApiHttpError`.
`retryAfter` holds the seconds to wait:

```ts
import { ApiHttpError } from "@barcodesgg/sdk";

try {
  await sdk.barcodes.lookup("198729729361");
} catch (error) {
  if (error instanceof ApiHttpError && error.status === 429) {
    await new Promise((r) => setTimeout(r, (error.retryAfter ?? 60) * 1000));
  } else throw error;
}
```

## Types

```ts
import type {
  ProductSearchResponse,
  ProductDetailsResponse,
  BarcodeLookupResponse,
  TokenUsageResponse,
} from "@barcodesgg/sdk";
```
