"""
routes/maharashtra.py
District-level Maharashtra data endpoints.

GET /api/maharashtra              — all districts
GET /api/district/<name>          — single district deep-dive
GET /api/maharashtra/top/<n>      — top N districts by suicides
GET /api/maharashtra/high-risk    — districts with risk >= 7.0
"""

from flask import Blueprint, jsonify, request
from utils.data_loader import DISTRICTS, get_district, get_top_districts, get_high_risk_districts
from utils.ml_utils import compute_risk_score, classify_risk, compute_correlations

maharashtra_bp = Blueprint("maharashtra", __name__)


@maharashtra_bp.route("/maharashtra")
def get_all_districts():
    """All Maharashtra districts with full metrics."""
    sort_by = request.args.get("sort", "suicides")
    order   = request.args.get("order", "desc")

    valid_sorts = {"suicides", "risk_score", "debt_avg_inr", "rainfall_mm", "irrigation_pct"}
    field = sort_by if sort_by in valid_sorts else "suicides"

    sorted_districts = sorted(
        DISTRICTS,
        key=lambda d: d.get(field, 0),
        reverse=(order != "asc")
    )

    # Enrich with computed fields
    enriched = []
    for d in sorted_districts:
        enriched.append({
            **d,
            "risk_label":  classify_risk(d.get("risk_score", 0)),
            "debt_income_ratio": round(
                d.get("debt_avg_inr", 0) / max(d.get("income_avg", 1), 1), 2
            ),
        })

    return jsonify({
        "districts": enriched,
        "count":     len(enriched),
        "sort_by":   field,
    })


@maharashtra_bp.route("/district/<district_name>")
def get_single_district(district_name: str):
    """Deep-dive profile for a single district."""
    district = get_district(district_name)

    if not district:
        return jsonify({
            "error": f"District '{district_name}' not found",
            "available_districts": [d["district"] for d in DISTRICTS]
        }), 404

    risk_score = district.get("risk_score", compute_risk_score(district))

    # Percentile rank among all districts
    all_scores = sorted([d.get("suicides", 0) for d in DISTRICTS], reverse=True)
    rank = all_scores.index(district.get("suicides", 0)) + 1

    # Nearest districts by risk profile similarity
    similar = _find_similar_districts(district, n=3)

    return jsonify({
        "district":    district["district"],
        "data":        district,
        "risk_label":  classify_risk(risk_score),
        "rank_in_state": rank,
        "total_districts": len(DISTRICTS),
        "debt_income_ratio": round(
            district.get("debt_avg_inr", 0) / max(district.get("income_avg", 1), 1), 2
        ),
        "similar_districts": similar,
        "analysis": _generate_district_analysis(district),
    })


@maharashtra_bp.route("/maharashtra/top/<int:n>")
def get_top_n(n: int):
    """Top N most affected districts."""
    n = min(max(n, 1), len(DISTRICTS))
    return jsonify({
        "districts": get_top_districts(n),
        "count": n,
    })


@maharashtra_bp.route("/maharashtra/high-risk")
def get_high_risk():
    """Districts with risk_score >= 7.0."""
    threshold = float(request.args.get("threshold", 7.0))
    districts = get_high_risk_districts(threshold)
    return jsonify({
        "districts": districts,
        "count": len(districts),
        "threshold": threshold,
    })


# ── Private helpers ────────────────────────────────────────────────────────

def _find_similar_districts(target: dict, n: int = 3) -> list[dict]:
    """Find districts with similar risk profiles using Euclidean distance."""
    import math

    def distance(a: dict, b: dict) -> float:
        fields = ["risk_score", "debt_avg_inr", "rainfall_mm", "irrigation_pct"]
        return math.sqrt(sum(
            ((a.get(f, 0) - b.get(f, 0)) ** 2) for f in fields
        ))

    others = [d for d in DISTRICTS if d["district"] != target["district"]]
    ranked = sorted(others, key=lambda d: distance(target, d))
    return [{"district": d["district"], "risk_score": d.get("risk_score")} for d in ranked[:n]]


def _generate_district_analysis(d: dict) -> str:
    """Generate a plain-text analysis snippet for a district."""
    name     = d["district"]
    suicides = d.get("suicides", 0)
    risk     = d.get("risk_score", 0)
    debt     = d.get("debt_avg_inr", 0)
    rain     = d.get("rainfall_mm", 0)
    irrig    = d.get("irrigation_pct", 0)
    income   = d.get("income_avg", 0)

    risk_label = classify_risk(risk)
    dti = round(debt / max(income, 1), 2)

    lines = [
        f"{name} is classified as a {risk_label.upper()} risk district with {suicides} recorded farmer suicides in 2022.",
        f"The average farmer debt stands at ₹{debt:,}, which is {dti}× the average annual income of ₹{income:,}.",
        f"Annual rainfall of {rain}mm combined with only {irrig}% irrigation coverage means most farmers are entirely rainfall-dependent.",
    ]

    if risk >= 8:
        lines.append("Immediate state intervention is recommended: debt relief, crop insurance, and mental health outreach.")
    elif risk >= 6.5:
        lines.append("Targeted support programs focusing on credit access and irrigation expansion are recommended.")
    else:
        lines.append("Continued monitoring and preventive programs should be maintained.")

    return " ".join(lines)
