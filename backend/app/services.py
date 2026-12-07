"""Pure Python business logic for bowl calculation and live kitchen status."""

from __future__ import annotations

from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from .catalog import (
    BOWL_OPTION_MAP,
    BOWL_OPTIONS,
    KITCHEN_ADDRESS,
    KITCHEN_CLOSE_TIME,
    KITCHEN_EMAIL,
    KITCHEN_HOURS_DISPLAY,
    KITCHEN_NEIGHBORHOOD,
    KITCHEN_OPEN_TIME,
    KITCHEN_PHONE,
    KITCHEN_TIMEZONE,
    MAX_DRESSINGS,
    MAX_TOPPINGS,
    MENU_CATEGORIES,
    MENU_ITEMS,
    SHOWCASE_ITEMS,
    STATION_STEPS,
    SUPER_INGREDIENTS,
)
from .models import (
    BowlCalculationResult,
    BowlOption,
    BowlSelection,
    KitchenStatus,
)


class BowlValidationError(ValueError):
    """Raised when a custom bowl selection violates kitchen rules."""


def _dedupe_preserving_order(items: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


def calculate_custom_bowl(selection: BowlSelection) -> BowlCalculationResult:
    """Validate custom bowl selections and compute exact price & nutrition totals."""
    base_id = (selection.base_id or "").strip()
    protein_id = (selection.protein_id or "").strip()

    if not base_id:
        raise BowlValidationError("Please select 1 grain or sprout base.")
    if not protein_id:
        raise BowlValidationError("Please select 1 tandoor or plant protein.")

    base = BOWL_OPTION_MAP.get(base_id)
    if base is None or base.group != "base":
        raise BowlValidationError(f"Invalid base selection: '{base_id}'.")

    protein = BOWL_OPTION_MAP.get(protein_id)
    if protein is None or protein.group != "protein":
        raise BowlValidationError(f"Invalid protein selection: '{protein_id}'.")

    topping_ids = _dedupe_preserving_order(
        [tid.strip() for tid in selection.topping_ids if tid and tid.strip()]
    )
    if len(topping_ids) > MAX_TOPPINGS:
        raise BowlValidationError(
            f"You may choose up to {MAX_TOPPINGS} crunch & produce toppings."
        )

    toppings: list[BowlOption] = []
    for tid in topping_ids:
        opt = BOWL_OPTION_MAP.get(tid)
        if opt is None or opt.group != "topping":
            raise BowlValidationError(f"Invalid topping selection: '{tid}'.")
        toppings.append(opt)

    dressing_ids = _dedupe_preserving_order(
        [did.strip() for did in selection.dressing_ids if did and did.strip()]
    )
    if len(dressing_ids) > MAX_DRESSINGS:
        raise BowlValidationError(
            f"You may choose up to {MAX_DRESSINGS} stone-ground dressings."
        )

    dressings: list[BowlOption] = []
    for did in dressing_ids:
        opt = BOWL_OPTION_MAP.get(did)
        if opt is None or opt.group != "dressing":
            raise BowlValidationError(f"Invalid dressing selection: '{did}'.")
        dressings.append(opt)

    chosen: list[BowlOption] = [base, protein, *toppings, *dressings]
    total_price = round(sum(item.price for item in chosen), 2)
    calories = sum(item.calories for item in chosen)
    protein_g = sum(item.protein_g for item in chosen)
    carbs_g = sum(item.carbs_g for item in chosen)
    fat_g = sum(item.fat_g for item in chosen)

    summary_parts = [protein.name, base.name]
    if toppings:
        summary_parts.append(f"+ {len(toppings)} topping{'s' if len(toppings) > 1 else ''}")
    if dressings:
        summary_parts.append(f"+ {len(dressings)} dressing{'s' if len(dressings) > 1 else ''}")

    return BowlCalculationResult(
        base=base,
        protein=protein,
        toppings=toppings,
        dressings=dressings,
        total_price=total_price,
        calories=calories,
        protein_g=protein_g,
        carbs_g=carbs_g,
        fat_g=fat_g,
        item_count=len(chosen),
        summary_label=" · ".join(summary_parts),
    )


def get_kitchen_status(
    now: datetime | None = None,
    timezone_name: str = KITCHEN_TIMEZONE,
) -> KitchenStatus:
    """Compute live OPEN NOW / CLOSED state against daily 7:00 AM – 9:30 PM hours."""
    tz = ZoneInfo(timezone_name)
    if now is None:
        local_dt = datetime.now(tz)
    elif now.tzinfo is None:
        local_dt = now.replace(tzinfo=tz)
    else:
        local_dt = now.astimezone(tz)

    local_t = local_dt.time().replace(tzinfo=None)
    is_open = KITCHEN_OPEN_TIME <= local_t < KITCHEN_CLOSE_TIME

    if is_open:
        status_label = "OPEN NOW"
        next_transition = "Closes today at 9:30 PM"
    else:
        status_label = "CLOSED"
        if local_t < KITCHEN_OPEN_TIME:
            next_transition = "Opens today at 7:00 AM"
        else:
            tomorrow = (local_dt + timedelta(days=1)).strftime("%A")
            next_transition = f"Opens {tomorrow} at 7:00 AM"

    hour_str = local_dt.strftime("%I:%M %p").lstrip("0")

    return KitchenStatus(
        is_open=is_open,
        status_label=status_label,
        hours_display=KITCHEN_HOURS_DISPLAY,
        current_time_display=hour_str,
        next_transition=next_transition,
        timezone=timezone_name,
        address=KITCHEN_ADDRESS,
        neighborhood=KITCHEN_NEIGHBORHOOD,
        phone=KITCHEN_PHONE,
        email=KITCHEN_EMAIL,
    )


def get_grouped_bowl_options() -> dict:
    return {
        "bases": [opt.to_dict() for opt in BOWL_OPTIONS if opt.group == "base"],
        "proteins": [opt.to_dict() for opt in BOWL_OPTIONS if opt.group == "protein"],
        "toppings": [opt.to_dict() for opt in BOWL_OPTIONS if opt.group == "topping"],
        "dressings": [opt.to_dict() for opt in BOWL_OPTIONS if opt.group == "dressing"],
        "limits": {
            "max_toppings": MAX_TOPPINGS,
            "max_dressings": MAX_DRESSINGS,
        },
    }


def get_full_catalog_payload(category: str | None = None) -> dict:
    menu_items = MENU_ITEMS
    if category and category != "All":
        menu_items = tuple(item for item in MENU_ITEMS if item.category == category)

    return {
        "showcase": [item.to_dict() for item in SHOWCASE_ITEMS],
        "stations": [step.to_dict() for step in STATION_STEPS],
        "supers": [sup.to_dict() for sup in SUPER_INGREDIENTS],
        "menu": {
            "categories": list(MENU_CATEGORIES),
            "items": [item.to_dict() for item in menu_items],
        },
        "builder": get_grouped_bowl_options(),
        "status": get_kitchen_status().to_dict(),
    }
