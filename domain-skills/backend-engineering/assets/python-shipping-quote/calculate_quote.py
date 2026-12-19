"""Business operation independent of the framework or concrete rate."""

from dataclasses import dataclass
from typing import Callable

from shipping_rate import ShippingRate


class InvalidShipmentWeight(ValueError):
    code = "INVALID_SHIPMENT_WEIGHT"


@dataclass(frozen=True)
class ShippingQuote:
    amount_cents: int
    currency: str = "USD"


def create_calculate_shipping_quote(
    rate: ShippingRate,
) -> Callable[[object], ShippingQuote]:
    def calculate_shipping_quote(weight_grams: object) -> ShippingQuote:
        if (
            isinstance(weight_grams, bool)
            or not isinstance(weight_grams, int)
            or not 1 <= weight_grams <= 30_000
        ):
            raise InvalidShipmentWeight("Shipment must weigh 1–30,000 grams")

        amount_cents = rate(weight_grams)
        if (
            isinstance(amount_cents, bool)
            or not isinstance(amount_cents, int)
            or not 0 <= amount_cents <= 2**53 - 1
        ):
            raise ValueError("Shipping rate returned an invalid amount")
        return ShippingQuote(amount_cents)

    return calculate_shipping_quote
