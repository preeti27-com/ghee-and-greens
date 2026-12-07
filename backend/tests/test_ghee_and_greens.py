"""Automated test suite for Ghee & Greens Python domain engine.

Compatible with both `pytest` and `python3 -m unittest`.
"""

from __future__ import annotations

import unittest
from datetime import datetime
from zoneinfo import ZoneInfo

from backend.app.catalog import (
    MENU_CATEGORIES,
    MENU_ITEMS,
    SHOWCASE_ITEMS,
    STATION_STEPS,
    SUPER_INGREDIENTS,
)
from backend.app.models import BowlSelection
from backend.app.services import (
    BowlValidationError,
    calculate_custom_bowl,
    get_kitchen_status,
)


def test_catalog_invariants() -> None:
    assert len(SHOWCASE_ITEMS) == 6
    assert [item.index for item in SHOWCASE_ITEMS] == [
        "01 / 06",
        "02 / 06",
        "03 / 06",
        "04 / 06",
        "05 / 06",
        "06 / 06",
    ]
    assert len(STATION_STEPS) == 5
    assert [step.step for step in STATION_STEPS] == ["01", "02", "03", "04", "05"]
    assert len(SUPER_INGREDIENTS) == 9
    assert set(MENU_CATEGORIES) == {
        "Bowls",
        "Wraps",
        "Smoothie Bowls",
        "Cold-Pressed",
        "Sweets",
    }
    present_categories = {item.category for item in MENU_ITEMS}
    assert present_categories == set(MENU_CATEGORIES)


def test_bowl_calculation_exact_totals() -> None:
    result = calculate_custom_bowl(
        BowlSelection(
            base_id="base-jeera-quinoa",       # ₹160 | 210 kcal | 8P | 36C | 4F
            protein_id="prot-charred-paneer",  # ₹160 | 240 kcal | 22P | 4C | 15F
            topping_ids=["top-makhana", "top-pomegranate"],  # ₹45 + ₹45 | 100 kcal | 3P | 17C | 2F
            dressing_ids=["dr-mint-coriander"],  # ₹25 | 45 kcal | 1P | 4C | 3F
        )
    )
    assert result.total_price == 435
    assert result.calories == 595
    assert result.protein_g == 34
    assert result.carbs_g == 61
    assert result.fat_g == 24
    assert result.item_count == 5


def test_bowl_calculation_deduplicates_toppings_and_dressings() -> None:
    result = calculate_custom_bowl(
        BowlSelection(
            base_id="base-ragi-millet",       # ₹150
            protein_id="prot-tandoori-chicken", # ₹190
            topping_ids=["top-avocado", "top-avocado"], # ₹75
            dressing_ids=["dr-cucumber-raita", "dr-cucumber-raita"], # ₹35
        )
    )
    assert len(result.toppings) == 1
    assert len(result.dressings) == 1
    assert result.total_price == 450


def test_bowl_validation_errors() -> None:
    invalid_cases = [
        BowlSelection(base_id="", protein_id="prot-charred-paneer", topping_ids=[], dressing_ids=[]),
        BowlSelection(base_id="base-jeera-quinoa", protein_id="", topping_ids=[], dressing_ids=[]),
        BowlSelection(base_id="unknown-base", protein_id="prot-charred-paneer", topping_ids=[], dressing_ids=[]),
        BowlSelection(base_id="base-jeera-quinoa", protein_id="top-makhana", topping_ids=[], dressing_ids=[]),
        BowlSelection(
            base_id="base-jeera-quinoa",
            protein_id="prot-charred-paneer",
            topping_ids=[
                "top-makhana",
                "top-ragi-crisps",
                "top-avocado",
                "top-blistered-tomatoes",
                "top-pomegranate",
            ],
            dressing_ids=[],
        ),
        BowlSelection(
            base_id="base-jeera-quinoa",
            protein_id="prot-charred-paneer",
            topping_ids=[],
            dressing_ids=["dr-mint-coriander", "dr-tamarind-ginger", "dr-kokum-garlic"],
        ),
    ]
    for case in invalid_cases:
        try:
            calculate_custom_bowl(case)
            raise AssertionError(f"Expected BowlValidationError for {case}")
        except BowlValidationError:
            pass


def test_kitchen_open_closed_boundaries() -> None:
    tz = ZoneInfo("America/Los_Angeles")

    before_open = datetime(2026, 12, 7, 6, 59, tzinfo=tz)
    status_before = get_kitchen_status(now=before_open)
    assert status_before.is_open is False
    assert status_before.status_label == "CLOSED"
    assert "7:00 AM" in status_before.next_transition

    at_open = datetime(2026, 12, 7, 7, 0, tzinfo=tz)
    status_open = get_kitchen_status(now=at_open)
    assert status_open.is_open is True
    assert status_open.status_label == "OPEN NOW"

    last_minute = datetime(2026, 12, 7, 21, 29, tzinfo=tz)
    status_last = get_kitchen_status(now=last_minute)
    assert status_last.is_open is True
    assert status_last.status_label == "OPEN NOW"

    at_close = datetime(2026, 12, 7, 21, 30, tzinfo=tz)
    status_closed = get_kitchen_status(now=at_close)
    assert status_closed.is_open is False
    assert status_closed.status_label == "CLOSED"


class GheeAndGreensTests(unittest.TestCase):
    def test_catalog(self) -> None:
        test_catalog_invariants()

    def test_calculation(self) -> None:
        test_bowl_calculation_exact_totals()
        test_bowl_calculation_deduplicates_toppings_and_dressings()

    def test_validation(self) -> None:
        test_bowl_validation_errors()

    def test_open_closed(self) -> None:
        test_kitchen_open_closed_boundaries()


if __name__ == "__main__":
    unittest.main()
