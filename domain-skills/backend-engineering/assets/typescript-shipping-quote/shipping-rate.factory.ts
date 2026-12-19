import { expressRate, standardRate, type ShippingRate } from "./shipping-rate.ts";

// Simple factory for the configured shipping service; no hidden global state.
export function createShippingRate(method: unknown): ShippingRate {
  switch (method) {
    case "standard":
      return standardRate;
    case "express":
      return expressRate;
    default:
      throw new Error("Unsupported shipping method");
  }
}
