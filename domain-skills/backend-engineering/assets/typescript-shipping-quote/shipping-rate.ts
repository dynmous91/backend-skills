// Illustrative shipping policies, not real carrier prices.
export interface ShippingRate {
  quoteCents(weightGrams: number): number;
}

export const standardRate: ShippingRate = {
  quoteCents: (weightGrams) => 500 + 100 * Math.ceil(weightGrams / 1000),
};

export const expressRate: ShippingRate = {
  quoteCents: (weightGrams) => 1000 + 200 * Math.ceil(weightGrams / 1000),
};
