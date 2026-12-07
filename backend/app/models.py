"""Structured domain models and validation schemas for Ghee & Greens."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Literal, Optional

try:
    from pydantic import BaseModel, Field

    HAS_PYDANTIC = True
except ImportError:  # pragma: no cover - stdlib fallback in minimal containers
    HAS_PYDANTIC = False
    BaseModel = object  # type: ignore[assignment,misc]
    Field = None  # type: ignore[assignment]


MenuCategory = Literal[
    "Bowls",
    "Wraps",
    "Smoothie Bowls",
    "Cold-Pressed",
    "Sweets",
]

BuilderGroup = Literal["base", "protein", "topping", "dressing"]


@dataclass(frozen=True)
class ShowcaseItem:
    index: str
    id: str
    title: str
    category: str
    price: float
    description: str
    protein_g: int
    calories: int
    carbs_g: int
    fat_g: int
    image_url: str
    highlight_note: str
    spice_level: str

    def to_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True)
class StationStep:
    step: str
    title: str
    subtitle: str
    description: str
    station_tag: str

    def to_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True)
class SuperIngredient:
    id: str
    name: str
    origin: str
    category: str
    tagline: str
    description: str
    key_benefit: str
    pairing_note: str
    nutrition_highlight: str
    botanical_code: str

    def to_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True)
class MenuItem:
    id: str
    name: str
    category: MenuCategory
    price: float
    calories: int
    protein_g: int
    description: str
    dietary: tuple[str, ...]
    image_url: Optional[str] = None

    def to_dict(self) -> dict:
        data = asdict(self)
        data["dietary"] = list(self.dietary)
        return data


@dataclass(frozen=True)
class BowlOption:
    id: str
    name: str
    group: BuilderGroup
    price: float
    calories: int
    protein_g: int
    carbs_g: int
    fat_g: int
    note: str

    def to_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True)
class BowlSelection:
    base_id: str
    protein_id: str
    topping_ids: list[str]
    dressing_ids: list[str]


@dataclass(frozen=True)
class BowlCalculationResult:
    base: BowlOption
    protein: BowlOption
    toppings: list[BowlOption]
    dressings: list[BowlOption]
    total_price: float
    calories: int
    protein_g: int
    carbs_g: int
    fat_g: int
    item_count: int
    summary_label: str

    def to_dict(self) -> dict:
        return {
            "base": self.base.to_dict(),
            "protein": self.protein.to_dict(),
            "toppings": [item.to_dict() for item in self.toppings],
            "dressings": [item.to_dict() for item in self.dressings],
            "total_price": self.total_price,
            "calories": self.calories,
            "protein_g": self.protein_g,
            "carbs_g": self.carbs_g,
            "fat_g": self.fat_g,
            "item_count": self.item_count,
            "summary_label": self.summary_label,
        }


@dataclass(frozen=True)
class KitchenStatus:
    is_open: bool
    status_label: Literal["OPEN NOW", "CLOSED"]
    hours_display: str
    current_time_display: str
    next_transition: str
    timezone: str
    address: str
    neighborhood: str
    phone: str
    email: str

    def to_dict(self) -> dict:
        return asdict(self)


if HAS_PYDANTIC:

    class BowlCalculatePayload(BaseModel):  # type: ignore[valid-type,misc]
        base_id: str = Field(..., min_length=1, max_length=64)
        protein_id: str = Field(..., min_length=1, max_length=64)
        topping_ids: list[str] = Field(default_factory=list, max_length=8)
        dressing_ids: list[str] = Field(default_factory=list, max_length=4)

    class TableReservationPayload(BaseModel):  # type: ignore[valid-type,misc]
        name: str = Field(..., min_length=1, max_length=60)
        phone: str = Field(..., min_length=7, max_length=20)
        party_size: int = Field(..., ge=1, le=12)
        time_slot: str = Field(..., min_length=3, max_length=30)
        seating_preference: str = Field(default="Counter Bar", max_length=40)
        note: str = Field(default="", max_length=200)
