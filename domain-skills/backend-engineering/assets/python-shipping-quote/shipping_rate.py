"""Illustrative shipping policies; not actual carrier rates."""

from typing import Callable

ShippingRate = Callable[[int], int]


def standard_rate(weight_grams: int) -> int:
    return 500 + 100 * ((weight_grams + 999) // 1000)


def express_rate(weight_grams: int) -> int:
    return 1000 + 200 * ((weight_grams + 999) // 1000)


def create_shipping_rate(method: object) -> ShippingRate:
    if method == "standard":
        return standard_rate
    if method == "express":
        return express_rate
    raise ValueError("Unsupported shipping method")
