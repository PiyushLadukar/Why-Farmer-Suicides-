"""
routes/search.py
Full-text search and filter endpoints.

GET /api/search?q=<term>&sort=suicides&order=desc&risk=high
"""

from flask import Blueprint, jsonify, request
from utils.data_loader import DISTRICTS, search_districts
from utils.ml_utils import classify_risk

search_bp = Blueprint("search", __name__)


@search_bp.route("/search")
def search():
    """
    Search and filter districts.
    Query params:
        q       — text search on district name
        sort    — sort field: suicides|risk_score|debt_avg_inr|rainfall_mm
        order   — asc|desc (default: desc)
        risk    — filter by risk label: critical|high|moderate|low|minimal
        limit   — number of results (default: 50, max: 100)
        offset  — pagination offset (default: 0)
    """
    q       = request.args.get("q", "").strip()
    sort_by = request.args.get("sort", "suicides")
    order   = request.args.get("order", "desc")
    risk    = request.args.get("risk", "")
    limit   = min(int(request.args.get("limit", 50)), 100)
    offset  = int(request.args.get("offset", 0))

    # Text filter
    results = search_districts(q) if q else DISTRICTS[:]

    # Risk filter
    if risk:
        results = [d for d in results if classify_risk(d.get("risk_score", 0)) == risk.lower()]

    # Sort
    valid_sorts = {"suicides", "risk_score", "debt_avg_inr", "rainfall_mm", "irrigation_pct", "income_avg"}
    field = sort_by if sort_by in valid_sorts else "suicides"
    results = sorted(results, key=lambda d: d.get(field, 0), reverse=(order != "asc"))

    # Paginate
    total = len(results)
    page_results = results[offset: offset + limit]

    # Enrich with computed fields
    enriched = [{
        **d,
        "risk_label":        classify_risk(d.get("risk_score", 0)),
        "debt_income_ratio": round(d.get("debt_avg_inr", 0) / max(d.get("income_avg", 1), 1), 2),
    } for d in page_results]

    return jsonify({
        "results":     enriched,
        "count":       len(enriched),
        "total":       total,
        "offset":      offset,
        "limit":       limit,
        "query":       q,
        "sort_by":     field,
        "order":       order,
        "risk_filter": risk or None,
    })


@search_bp.route("/search/filters")
def get_filter_options():
    """Return available filter options for the Data Explorer UI."""
    risk_counts = {}
    for d in DISTRICTS:
        label = classify_risk(d.get("risk_score", 0))
        risk_counts[label] = risk_counts.get(label, 0) + 1

    return jsonify({
        "risk_levels":  list(risk_counts.keys()),
        "risk_counts":  risk_counts,
        "sort_options": [
            {"value": "suicides",        "label": "Farmer Suicides"},
            {"value": "risk_score",      "label": "Risk Score"},
            {"value": "debt_avg_inr",    "label": "Average Debt"},
            {"value": "rainfall_mm",     "label": "Rainfall"},
            {"value": "irrigation_pct",  "label": "Irrigation %"},
            {"value": "income_avg",      "label": "Average Income"},
        ],
        "total_districts": len(DISTRICTS),
    })
