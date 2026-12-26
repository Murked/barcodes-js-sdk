// Loads the built package the way a user does, with import and with require, and checks two requests.
import assert from "node:assert";
import { createRequire } from "node:module";
import { createSdk } from "@barcodesgg/sdk";

assert.equal(typeof createRequire(import.meta.url)("@barcodesgg/sdk").createSdk, "function");

const urls = [];
const answer = { error: false, summary: { median: 1 }, results: [] };
const fetch = async (url) => (urls.push(decodeURIComponent(url)), Response.json(answer));
const sdk = createSdk({ apiKey: "T", fetch });
assert.equal((await sdk.prices.sold({ q: "lego", count: 10, aspects: { Color: "Black" } })).summary.median, 1);
await sdk.prices.byStyleCode("DD1391-100", { sites: ["stockx", "alias"] });
assert.deepEqual(urls, [
    "https://barcodes.gg/api/v2/prices/sold?q=lego&count=10&aspects[Color]=Black",
    "https://barcodes.gg/api/v2/prices/DD1391-100?sites=stockx,alias",
]);
console.log("ok");
