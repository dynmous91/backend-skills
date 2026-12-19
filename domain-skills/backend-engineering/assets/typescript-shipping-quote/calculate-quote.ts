import type { ShippingRate } from "./shipping-rate.ts";

export class InvalidShipmentWeight extends Error {
  readonly code = "INVALID_SHIPMENT_WEIGHT";
}

export type ShippingQuote = Readonly<{ amountCents: number; currency: "USD" }>;

// A use case owns its business invariant; delivery adapters map its errors.
export function createCalculateShippingQuote(rate: ShippingRate) {
  return function calculateShippingQuote(weightGrams: unknown): ShippingQuote {
    if (
      typeof weightGrams !== "number" ||
      !Number.isInteger(weightGrams) ||
      weightGrams < 1 ||
      weightGrams > 30_000
    ) {
      throw new InvalidShipmentWeight("Shipment must weigh 1–30,000 grams");
    }

    const amountCents = rate.quoteCents(weightGrams);
    if (!Number.isSafeInteger(amountCents) || amountCents < 0) {
      throw new Error("Shipping rate returned an invalid amount");
    }
    return { amountCents, currency: "USD" };
  };
}
