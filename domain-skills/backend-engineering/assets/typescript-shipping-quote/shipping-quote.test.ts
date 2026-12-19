import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createShippingQuoteApplication } from "./app.ts";
import {
  createCalculateShippingQuote,
  InvalidShipmentWeight,
} from "./calculate-quote.ts";

test("standard rate rounds the shipment to whole kilograms", () => {
  const { calculateShippingQuote } = createShippingQuoteApplication({ method: "standard" });
  assert.deepEqual(calculateShippingQuote(1001), { amountCents: 700, currency: "USD" });
});

test("express changes the pricing policy without changing the use case", () => {
  const { calculateShippingQuote } = createShippingQuoteApplication({ method: "express" });
  assert.deepEqual(calculateShippingQuote(1001), { amountCents: 1400, currency: "USD" });
});

test("shipment weight accepts both inclusive business boundaries", () => {
  const { calculateShippingQuote } = createShippingQuoteApplication({ method: "standard" });
  assert.equal(calculateShippingQuote(1).amountCents, 600);
  assert.equal(calculateShippingQuote(30_000).amountCents, 3500);
});

test("invalid shipment weights fail before pricing is invoked", () => {
  const calculateShippingQuote = createCalculateShippingQuote({
    quoteCents: () => assert.fail("Pricing must not run for invalid weight"),
  });
  for (const invalid of [0, -1, 30_001, 1.1, NaN, Infinity, "1000", null]) {
    assert.throws(() => calculateShippingQuote(invalid), InvalidShipmentWeight);
  }
});

test("a new policy is injected without editing the use case", () => {
  const calculateShippingQuote = createCalculateShippingQuote({
    quoteCents: (weightGrams) => weightGrams + 50,
  });
  assert.equal(calculateShippingQuote(100).amountCents, 150);
});

test("invalid rate output cannot become a customer quote", () => {
  for (const invalid of [-1, NaN, Infinity, 0.5]) {
    const calculateShippingQuote = createCalculateShippingQuote({
      quoteCents: () => invalid,
    });
    assert.throws(() => calculateShippingQuote(1000), /invalid amount/);
  }
});

test("unsupported configuration fails during composition", () => {
  assert.throws(
    () => createShippingQuoteApplication({ method: "overnight" }),
    /Unsupported shipping method/,
  );
});
