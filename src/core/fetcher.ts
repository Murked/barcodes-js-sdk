export type Fetcher = typeof fetch;

export interface FetcherOptions {
    fetch?: Fetcher;
}

export function getFetch(customFetch?: Fetcher): Fetcher {
    if (customFetch) return customFetch;

    if (typeof fetch !== "undefined") {
        // Cloudflare Workers and browsers refuse fetch as a method of another object.
        return (input, init) => fetch(input, init);
    }

    throw new Error(
        "No fetch implementation found. Pass one in options."
    );
}