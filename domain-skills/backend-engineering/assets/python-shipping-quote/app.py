"""Composition root: bind selected dependencies outside business logic."""

from calculate_quote import create_calculate_shipping_quote
from shipping_rate import create_shipping_rate


def create_shipping_quote_application(method: object):
    return create_calculate_shipping_quote(create_shipping_rate(method))
