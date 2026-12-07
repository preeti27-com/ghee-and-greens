"""FastAPI application and zero-dependency stdlib HTTP server runner for Ghee & Greens."""

from __future__ import annotations

import json
import os
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

from .catalog import MENU_CATEGORIES, MENU_ITEMS, SHOWCASE_ITEMS, STATION_STEPS, SUPER_INGREDIENTS
from .models import BowlSelection, TableReservationPayload
from .services import (
    BowlValidationError,
    calculate_custom_bowl,
    create_reservation,
    get_full_catalog_payload,
    get_grouped_bowl_options,
    get_kitchen_status,
    get_live_crowd_status,
)

MAX_JSON_BODY_BYTES = 64 * 1024

try:
    from fastapi import FastAPI, HTTPException, Query
    from fastapi.middleware.cors import CORSMiddleware

    from .models import BowlCalculatePayload

    HAS_FASTAPI = True
except ImportError:  # pragma: no cover - stdlib fallback in minimal containers
    HAS_FASTAPI = False
    FastAPI = None  # type: ignore[assignment,misc]


def build_fastapi_app():  # type: ignore[no-untyped-def]
    if not HAS_FASTAPI:
        return None

    api = FastAPI(
        title="Ghee & Greens Kitchen API",
        version="1.0.0",
        description="Python source of truth for Ghee & Greens bowls, macros, and kitchen status.",
    )
    api.add_middleware(
        CORSMiddleware,
        allow_origins=["http://127.0.0.1:3000", "http://localhost:3000"],
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type"],
    )

    @api.get("/api/health")
    def health() -> dict:
        return {"status": "ok", "engine": "python-fastapi"}

    @api.get("/api/bootstrap")
    def bootstrap() -> dict:
        return get_full_catalog_payload()

    @api.get("/api/showcase")
    def showcase() -> dict:
        return {"items": [item.to_dict() for item in SHOWCASE_ITEMS]}

    @api.get("/api/stations")
    def stations() -> dict:
        return {"items": [step.to_dict() for step in STATION_STEPS]}

    @api.get("/api/supers")
    def supers() -> dict:
        return {"items": [item.to_dict() for item in SUPER_INGREDIENTS]}

    @api.get("/api/menu")
    def menu(category: str | None = Query(default=None)) -> dict:
        items = MENU_ITEMS
        if category and category != "All":
            items = tuple(item for item in MENU_ITEMS if item.category == category)
        return {
            "categories": list(MENU_CATEGORIES),
            "items": [item.to_dict() for item in items],
        }

    @api.get("/api/bowl/options")
    def bowl_options() -> dict:
        return get_grouped_bowl_options()

    @api.post("/api/bowl/calculate")
    def bowl_calculate(payload: BowlCalculatePayload) -> dict:  # type: ignore[valid-type]
        try:
            result = calculate_custom_bowl(
                BowlSelection(
                    base_id=payload.base_id,
                    protein_id=payload.protein_id,
                    topping_ids=list(payload.topping_ids),
                    dressing_ids=list(payload.dressing_ids),
                )
            )
            return result.to_dict()
        except BowlValidationError as exc:
            raise HTTPException(status_code=422, detail=str(exc)) from exc

    @api.get("/api/reservations/live-status")
    def api_get_live_crowd_status() -> dict:
        return get_live_crowd_status()

    @api.post("/api/reservations/book")
    def api_create_reservation(payload: TableReservationPayload) -> dict:  # type: ignore[valid-type]
        return create_reservation(payload)

    @api.get("/api/status")
    def kitchen_status() -> dict:
        return get_kitchen_status().to_dict()

    return api


app = build_fastapi_app()


class _KitchenHTTPHandler(BaseHTTPRequestHandler):
    """Thread-safe stdlib HTTP handler serving the exact same Python domain logic."""

    server_version = "GheeAndGreensPython/1.0"

    def log_message(self, format: str, *args) -> None:  # noqa: A002
        return

    def _send_json(self, status_code: int, payload: dict) -> None:
        encoded = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(encoded)

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = parsed.path
        params = parse_qs(parsed.query)

        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok", "engine": "python-stdlib"})
            return
        if path == "/api/bootstrap":
            self._send_json(HTTPStatus.OK, get_full_catalog_payload())
            return
        if path == "/api/showcase":
            self._send_json(
                HTTPStatus.OK, {"items": [item.to_dict() for item in SHOWCASE_ITEMS]}
            )
            return
        if path == "/api/stations":
            self._send_json(
                HTTPStatus.OK, {"items": [step.to_dict() for step in STATION_STEPS]}
            )
            return
        if path == "/api/supers":
            self._send_json(
                HTTPStatus.OK, {"items": [item.to_dict() for item in SUPER_INGREDIENTS]}
            )
            return
        if path == "/api/menu":
            category = params.get("category", [None])[0]
            items = MENU_ITEMS
            if category and category != "All":
                items = tuple(item for item in MENU_ITEMS if item.category == category)
            self._send_json(
                HTTPStatus.OK,
                {
                    "categories": list(MENU_CATEGORIES),
                    "items": [item.to_dict() for item in items],
                },
            )
            return
        if path == "/api/bowl/options":
            self._send_json(HTTPStatus.OK, get_grouped_bowl_options())
            return
        if path == "/api/reservations/live-status":
            self._send_json(HTTPStatus.OK, get_live_crowd_status())
            return
        if path == "/api/status":
            self._send_json(HTTPStatus.OK, get_kitchen_status().to_dict())
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"detail": "Endpoint not found."})

    def do_POST(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = parsed.path

        if path not in ("/api/bowl/calculate", "/api/reservations/book"):
            self._send_json(HTTPStatus.NOT_FOUND, {"detail": "Endpoint not found."})
            return

        raw_length = self.headers.get("Content-Length", "0")
        try:
            content_length = int(raw_length)
        except ValueError:
            self._send_json(HTTPStatus.BAD_REQUEST, {"detail": "Invalid Content-Length."})
            return

        if content_length <= 0 or content_length > MAX_JSON_BODY_BYTES:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"detail": "Request body is missing or exceeds size limit."},
            )
            return

        try:
            body_bytes = self.rfile.read(content_length)
            data = json.loads(body_bytes.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"detail": "Malformed JSON payload."})
            return

        if not isinstance(data, dict):
            self._send_json(HTTPStatus.UNPROCESSABLE_ENTITY, {"detail": "Expected JSON object."})
            return

        if path == "/api/bowl/calculate":
            base_id = data.get("base_id")
            protein_id = data.get("protein_id")
            topping_ids = data.get("topping_ids", [])
            dressing_ids = data.get("dressing_ids", [])

            if (
                not isinstance(base_id, str)
                or not isinstance(protein_id, str)
                or not isinstance(topping_ids, list)
                or not isinstance(dressing_ids, list)
                or not all(isinstance(x, str) for x in topping_ids)
                or not all(isinstance(x, str) for x in dressing_ids)
            ):
                self._send_json(
                    HTTPStatus.UNPROCESSABLE_ENTITY,
                    {"detail": "Invalid field types in bowl calculation payload."},
                )
                return

            try:
                result = calculate_custom_bowl(
                    BowlSelection(
                        base_id=base_id,
                        protein_id=protein_id,
                        topping_ids=topping_ids,
                        dressing_ids=dressing_ids,
                    )
                )
                self._send_json(HTTPStatus.OK, result.to_dict())
            except BowlValidationError as exc:
                self._send_json(HTTPStatus.UNPROCESSABLE_ENTITY, {"detail": str(exc)})
            return

        if path == "/api/reservations/book":
            name = data.get("name")
            phone = data.get("phone")
            party_size = data.get("party_size")
            time_slot = data.get("time_slot")
            seating_preference = data.get("seating_preference", "Counter Bar")
            note = data.get("note", "")

            if not isinstance(name, str) or not isinstance(phone, str) or not isinstance(party_size, int) or not isinstance(time_slot, str):
                self._send_json(
                    HTTPStatus.UNPROCESSABLE_ENTITY,
                    {"detail": "Invalid field types in reservation payload."},
                )
                return

            class _StdlibPayload:
                def __init__(self, d):
                    self.name = d["name"]
                    self.phone = d["phone"]
                    self.party_size = d["party_size"]
                    self.time_slot = d["time_slot"]
                    self.seating_preference = d.get("seating_preference", "Counter Bar")
                    self.note = d.get("note", "")

            resp = create_reservation(_StdlibPayload(data))
            self._send_json(HTTPStatus.OK, resp)
            return


def run_server(host: str = "127.0.0.1", port: int = 8100) -> None:
    if HAS_FASTAPI:
        try:
            import uvicorn  # type: ignore[import-not-found]

            uvicorn.run(app, host=host, port=port, log_level="warning")
            return
        except ImportError:
            pass

    server = ThreadingHTTPServer((host, port), _KitchenHTTPHandler)
    print(f"Ghee & Greens Python API listening on http://{host}:{port}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    port = int(os.environ.get("PYTHON_API_PORT", "8100"))
    run_server(host="127.0.0.1", port=port)
