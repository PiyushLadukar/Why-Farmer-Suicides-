"""
utils/data_loader.py
Centralized data loading for all routes.
All processed JSON data is loaded once at startup.
"""

import json
import os
from pathlib import Path

# ── Resolve data directory ─────────────────────────────────────────────────
BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data" / "processed"


def _load_json(filename: str) -> dict | list:
    """Load a JSON file from the processed data directory."""
    path = DATA_DIR / filename
    if not path.exists():
        raise FileNotFoundError(f"Data file not found: {path}")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


# ── Pre-load all datasets ──────────────────────────────────────────────────
try:
    _districts_raw = _load_json("maharashtra_districts.json")
    DISTRICTS: list[dict] = _districts_raw.get("districts", [])
    YEARLY_TREND: list[dict] = _districts_raw.get("yearly_trend", [])
except FileNotFoundError:
    # Fallback inline data if files are missing
    DISTRICTS = []
    YEARLY_TREND = []

try:
    _statewise_raw = _load_json("statewise_data.json")
    STATES: list[dict] = _statewise_raw.get("states", [])
    NATIONAL_STATS: dict = _statewise_raw.get("national_stats", {})
except FileNotFoundError:
    STATES = []
    NATIONAL_STATS = {}

try:
    _insights_raw = _load_json("insights.json")
    INSIGHTS: list[dict] = _insights_raw.get("insights", [])
    KEY_CORRELATIONS: list[dict] = _insights_raw.get("key_correlations", [])
    CLUSTER_ANALYSIS: dict = _insights_raw.get("cluster_analysis", {})
except FileNotFoundError:
    INSIGHTS = []
    KEY_CORRELATIONS = []
    CLUSTER_ANALYSIS = {}


# ── Helper accessors ──────────────────────────────────────────────────────
def get_district(name: str) -> dict | None:
    """Return a single district by name (case-insensitive)."""
    name_lower = name.lower().strip()
    for d in DISTRICTS:
        if d["district"].lower() == name_lower:
            return d
    return None


def get_top_districts(n: int = 10, sort_by: str = "suicides") -> list[dict]:
    """Return top-N districts sorted by a given metric."""
    valid_fields = {"suicides", "risk_score", "debt_avg_inr", "crop_failure_pct"}
    field = sort_by if sort_by in valid_fields else "suicides"
    return sorted(DISTRICTS, key=lambda d: d.get(field, 0), reverse=True)[:n]


def get_high_risk_districts(threshold: float = 7.0) -> list[dict]:
    """Return districts with risk_score >= threshold."""
    return [d for d in DISTRICTS if d.get("risk_score", 0) >= threshold]


def search_districts(query: str) -> list[dict]:
    """Full-text search across district name and region fields."""
    q = query.lower().strip()
    return [d for d in DISTRICTS if q in d["district"].lower()]
