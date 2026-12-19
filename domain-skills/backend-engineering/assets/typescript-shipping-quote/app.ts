import { createCalculateShippingQuote } from "./calculate-quote.ts";
import { createShippingRate } from "./shipping-rate.factory.ts";

// Composition root: select and inject dependencies outside the use case.
export function createShippingQuoteApplication(config: { method: unknown }) {
  return {
    calculateShippingQuote: createCalculateShippingQuote(
      createShippingRate(config.method),
    ),
  };
}
