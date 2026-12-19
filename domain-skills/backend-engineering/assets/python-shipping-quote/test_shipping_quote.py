import unittest

from app import create_shipping_quote_application
from calculate_quote import (
    InvalidShipmentWeight,
    ShippingQuote,
    create_calculate_shipping_quote,
)


class ShippingQuoteTests(unittest.TestCase):
    def test_standard_rate(self):
        quote = create_shipping_quote_application("standard")
        self.assertEqual(quote(1001), ShippingQuote(700))

    def test_express_rate(self):
        quote = create_shipping_quote_application("express")
        self.assertEqual(quote(1001), ShippingQuote(1400))

    def test_inclusive_weight_limits(self):
        quote = create_shipping_quote_application("standard")
        self.assertEqual(quote(1), ShippingQuote(600))
        self.assertEqual(quote(30_000), ShippingQuote(3500))

    def test_invalid_weights_never_invoke_pricing(self):
        def unexpected_rate(_weight):
            self.fail("Pricing must not run for invalid weight")

        quote = create_calculate_shipping_quote(unexpected_rate)
        for invalid in (0, -1, 30_001, 1.1, float("nan"), "1000", None, True):
            with self.subTest(invalid=invalid):
                with self.assertRaises(InvalidShipmentWeight):
                    quote(invalid)

    def test_new_policy_without_editing_use_case(self):
        quote = create_calculate_shipping_quote(lambda weight: weight + 50)
        self.assertEqual(quote(100), ShippingQuote(150))

    def test_invalid_policy_result(self):
        for invalid in (-1, float("nan"), 0.5, True, 2**53):
            with self.subTest(invalid=invalid):
                quote = create_calculate_shipping_quote(lambda _weight: invalid)
                with self.assertRaisesRegex(ValueError, "invalid amount"):
                    quote(1000)

    def test_unsupported_configuration(self):
        with self.assertRaisesRegex(ValueError, "Unsupported shipping method"):
            create_shipping_quote_application("overnight")
