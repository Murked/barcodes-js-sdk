export type ApiMessage = string | Record<string, string[]>;

export interface V2Meta {
    response_time: string;
    request_fulfilled: boolean;
    request_debited: boolean;
}

export interface V2EnvelopeBase extends V2Meta {
    error: boolean;
}

export interface V2SuccessEnvelope extends V2EnvelopeBase {
    error: false;
}

export interface V2ErrorEnvelope extends V2EnvelopeBase {
    error: true;
    message: ApiMessage;
}

export interface ProductRecord {
    product_name: string | null;
    product_brand: string | null;
    product_category: string | null;
    product_unique_id: string | null;
    product_style_code: string | null;
    product_release_date: string | null;
    product_description: string | null;
    product_colorway: string | null;
    product_retail_price: string | number | null;
    product_image?: string | null;
    product_data?: unknown;
    _id?: string;
    match_count?: number;
    product_last_checked?: string | null;
    product_added?: string | null;
    product_updated?: string | null;
}

export interface ProductsPagination {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
}

export interface CursorPagination {
    current_page: string;
    next_page: string | null;
    has_next_page: boolean;
}

export interface ProductSearchResponse extends V2SuccessEnvelope {
    results: ProductRecord[];
    pagination: ProductsPagination;
}

export interface ProductBulkSearchResponse extends V2SuccessEnvelope {
    results: ProductRecord[];
}

export interface ProductLookupBySkuResponse extends V2SuccessEnvelope {
    results: ProductRecord[];
}

export interface ProductLookupByUidResponse extends V2SuccessEnvelope {
    results: ProductRecord[];
}

export interface ProductDetailsSize {
    eu: string;
    uk: string;
    us: string;
    ean: string | null;
    upc: string | null;
}

export interface ProductDetails {
    sku: string;
    type: string;
    colourway: string;
    category: string;
    title: string;
    brand: string;
    nickname: string;
    designer: string;
    main_color: string;
    model: string;
    product_unique_id: string | null;
    gender: string;
    upper_material: string;
    release_date: string;
    release_date_formatted: string;
    retail_price: string | number | null;
    retail_price_gbp: string | number | null;
    retail_price_usd: string | number | null;
    description: string;
    stockx_total_sold: string | number | null;
    image: string;
    sizes: ProductDetailsSize[];
    variants: number;
    variant_format: string;
    size_run: string;
    internal_category: string;
    search_sku: string;
}

export interface ProductDetailsResponse extends V2SuccessEnvelope {
    product: ProductDetails;
}

export interface ProductUpcomingResponse extends V2SuccessEnvelope {
    results: ProductRecord[];
    pagination: CursorPagination;
}

export interface ProductLatestResponse extends V2SuccessEnvelope {
    products: ProductRecord[];
    pagination: CursorPagination;
}

export interface ProductAlternativeEntity {
    slug: string;
    sku: string;
}

export interface ProductAlternativesResponse extends V2SuccessEnvelope {
    stockx?: ProductAlternativeEntity;
    goat?: ProductAlternativeEntity;
    alternatives?: unknown[];
}

export interface BarcodeProductSize {
    us: string | number | null;
    uk: string | number | null;
    eu: string | number | null;
}

export interface BarcodeLookupProduct {
    product_name: string | null;
    product_brand: string | null;
    product_category: string | null;
    product_unique_id: string | null;
    product_description: string | null;
    product_style_code: string | null;
    product_colorway: string | null;
    product_release_date: string | null;
    product_retail_price: string | number | null;
    product_image: string | null;
    product_sizes: (string | number)[];
    product_added: string | null;
    product_updated: string | null;
    product_data?: unknown;
    us_sizes?: string[];
}

export interface BarcodeLookupBarcode {
    barcode_type: string;
    barcode_value: string;
    barcode_added: string | null;
    product_size: BarcodeProductSize;
}

/** The answer for fields "*". */
export interface BarcodeLookupFullResponse extends V2SuccessEnvelope {
    product: BarcodeLookupProduct;
    barcode: BarcodeLookupBarcode;
}

/** The answer for a list of fields. */
export type BarcodeLookupPartialResponse = V2SuccessEnvelope & { [key: string]: unknown };

export type BarcodeLookupResponse = BarcodeLookupFullResponse | BarcodeLookupPartialResponse;

export interface BarcodeBySkuRecord {
    product_barcode_type: string;
    product_barcode_value: string;
    product_size: BarcodeProductSize;
    isVerified: boolean;
}

export interface BarcodeLookupBySkuResponse extends V2SuccessEnvelope {
    barcodes: BarcodeBySkuRecord[];
    pagination: CursorPagination;
}

export interface TokenUsageCalls {
    remaining: number;
    lifetime: number;
    plan_limit: number;
    used_this_cycle: number;
}

export interface TokenUsagePlan {
    type: string;
    name: string;
    expires_at: string;
    rate_limit: number;
    token_limit: number;
}

export interface TokenUsageToken {
    name: string;
    last_used_at: string;
}

export interface TokenUsageActivity {
    last_api_call_at: string;
    last_api_call_name: string;
    last_api_call_status: number;
}

export interface TokenUsageEstimates {
    average_daily_usage: number;
    estimated_days_left: number;
    basis: string;
}

export interface TokenUsage {
    calls: TokenUsageCalls;
    plan: TokenUsagePlan;
    token: TokenUsageToken;
    activity: TokenUsageActivity;
    estimates: TokenUsageEstimates;
}

export interface TokenUsageResponse extends V2SuccessEnvelope {
    usage: TokenUsage;
}

export interface ProductSearchParams {
    query: string;
    results?: number;
    page?: number;
}

export interface ProductBulkSearchBody {
    styleCodes: string[];
}

export interface ProductUpcomingQuery {
    results?: number;
    page?: number;
}

export interface ProductLatestQuery {
    page?: number;
    sort?: "asc" | "desc";
    release_date_search?: boolean;
    release_date?: string;
}

export type BarcodeLookupFields = "*" | string[];

export interface BarcodeLookupQuery {
    fields: BarcodeLookupFields;
}

export interface BarcodeLookupBySkuQuery {
    sizerun?: boolean;
    is_verified?: boolean;
}

export interface BarcodeBulkLookupOptions {
    fields?: BarcodeLookupFields;
    show_data?: 0 | 1;
}

export interface BarcodeBulkLookupItem {
    found: boolean;
    product?: BarcodeLookupProduct;
    barcode?: BarcodeLookupBarcode;
    message?: string;
    [key: string]: unknown;
}

export interface BarcodeBulkLookupResponse extends V2SuccessEnvelope {
    count: number;
    matched: number;
    missed: number;
    calls_used: number;
    results: Record<string, BarcodeBulkLookupItem>;
}

export type PriceSiteSlug =
    | "all"
    | "stockx"
    | "alias"
    | "klekt"
    | "sneak"
    | "nordicsneakers"
    | "kickscrew"
    | "woovin"
    | "kaufland"
    | "ebay"
    | "sneakerask"
    | "hypeboost"
    | "laced"
    | "limitedresell"
    | "poizon";

export interface PriceLookupQuery {
    sites?: PriceSiteSlug | PriceSiteSlug[] | string;
    currency?: string;
    market?: string | string[];
    region?: string;
    consign?: "false" | "true" | "both";
    fresh?: "auto" | "cache";
    seller_level?: 1 | 2 | 3 | 4 | 5;
    include_cashout?: boolean;
    is_slug?: boolean;
    slug_store?: "stockx" | "alias" | "goat";
}

export interface PriceBatchQuery {
    sites?: PriceSiteSlug | PriceSiteSlug[] | string;
    currency?: string;
    market?: string | string[];
    region?: string;
    consign?: "false" | "true" | "both";
    seller_level?: 1 | 2 | 3 | 4 | 5;
    include_cashout?: boolean;
}

export interface PriceHistoryQuery {
    sites?: PriceSiteSlug | PriceSiteSlug[] | string;
    currency?: string;
    market?: string | string[];
    region?: string;
    consign?: "false" | "true" | "both";
    days?: number;
    size?: string;
}

export interface PriceSizeEntry {
    as_of: string;
    size: string | null;
    us: string | null;
    eu: string | null;
    uk: string | null;
    price?: number | null;
    ask?: number | null;
    bid: number | null;
    last_sale?: number | null;
    global_indicator?: number | null;
    sales: number | null;
    payout_estimate?: number | null;
}

export interface PriceSiteBlock {
    site: string;
    currency: string;
    market: string | null;
    region?: string | null;
    is_consign: boolean;
    as_of: string;
    fee_basis?: Record<string, unknown>;
    sizes: PriceSizeEntry[];
}

export interface PriceResultPayload {
    style_code: string;
    query: Record<string, unknown>;
    as_of: string;
    is_stale: boolean;
    refreshing_sites?: string[];
    sites: PriceSiteBlock[];
}

export interface PriceLookupResponse extends V2SuccessEnvelope {
    results: PriceResultPayload;
}

export interface PriceBatchItem {
    found: boolean;
    data?: PriceResultPayload;
    message?: string;
}

export interface PriceBatchResponse extends V2SuccessEnvelope {
    query: Record<string, unknown>;
    count: number;
    matched: number;
    missed: number;
    calls_used: number;
    results: Record<string, PriceBatchItem>;
}

export interface PriceHistoryPoint {
    date: string;
    min_ask: number | null;
    median_ask: number | null;
    max_ask: number | null;
    size_count: number;
}

export interface PriceHistorySeries {
    site: string;
    currency: string;
    market: string | null;
    region?: string | null;
    is_consign: boolean;
    points: PriceHistoryPoint[];
}

export interface PriceHistoryResponse extends V2SuccessEnvelope {
    results: {
        style_code: string;
        days: number;
        size: string | null;
        series: PriceHistorySeries[];
    };
}

export interface SoldSearchQuery {
    /** Send q, barcode or style_code. */
    q?: string;
    barcode?: string;
    style_code?: string;
    size?: string;
    site?: "com" | "co.uk" | "de" | "fr" | "it" | "es" | "ca" | "com.au" | "at" | "ch" | "ie" | "nl" | "pl" | "be-fr" | "be-nl" | "com.my" | "all";
    category?: string;
    raw?: boolean;
    condition?: string;
    buying_format?: string;
    min_price?: number;
    max_price?: number;
    days?: number;
    sold_after?: string;
    sold_before?: string;
    seller_country?: string;
    buyer_country?: string;
    top_rated?: boolean;
    authenticity_guaranteed?: boolean;
    aspects?: Record<string, string>;
    grade?: string;
    exclude_items?: string;
    sort?: "newest" | "oldest" | "price_high" | "price_low" | "units_high" | "units_low" | "revenue_high" | "revenue_low" | "shipping_high" | "shipping_low" | "bids_high" | "bids_low";
    page?: number;
    count?: 10 | 20 | 50 | 100 | 200;
}

export interface SoldListing {
    item_id: string;
    title: string;
    price: number;
    currency: string;
    shipping: number | null;
    total: number | null;
    units_sold: number;
    sold_at: string;
    format: string;
    bids: number | null;
    url: string;
    image: string | null;
}

export interface SoldSummary {
    currency: string | null;
    median: number | null;
    average: number | null;
    min: number | null;
    max: number | null;
    units_sold: number;
    listings_sold: number;
    listings_unsold: number;
    /** Sold listings divided by the sold and the unsold listings. */
    sell_through: number | null;
    [key: string]: unknown;
}

export interface SoldSearchResponse extends V2SuccessEnvelope {
    query: Record<string, unknown>;
    summary: SoldSummary;
    has_more: boolean;
    results: SoldListing[];
}

export interface SoldFiltersResponse extends V2SuccessEnvelope {
    [key: string]: unknown;
}

export interface CustomsTariffsQuery {
    destination?: "DE" | "GB";
    upper_material?: string;
    category?: string;
}

export interface CustomsTariffsResponse extends V2SuccessEnvelope {
    tariffs: unknown[];
    [key: string]: unknown;
}

export interface CustomsEstimateBody {
    destination: "DE" | "GB";
    item_value: number;
    currency?: string;
    shipping?: number;
    tariff_code?: string;
    upper_material?: string;
    style_code?: string;
}

export interface CustomsEstimateResponse extends V2SuccessEnvelope {
    estimate: Record<string, unknown>;
    [key: string]: unknown;
}