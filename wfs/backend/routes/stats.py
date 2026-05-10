"""
routes/stats.py
Aggregate national + Maharashtra statistics.

GET /api/stats       — national overview stats
GET /api/statewise   — all states comparison
"""

from flask import Blueprint, jsonify
from utils.data_loader import STATES, NATIONAL_STATS, DISTRICTS, YEARLY_TREND
from utils.ml_utils import district_summary_stats, compute_correlations

stats_bp = Blueprint("stats", __name__)


@stats_bp.route("/stats")
def get_stats():
    """
    Returns national aggregate statistics and Maharashtra summary.
    Used by Home page stats cards.
    """
    mh_summary = district_summary_stats(DISTRICTS)

    return jsonify({
        "national": {
            "total_suicides_2022":    NATIONAL_STATS.get("total_2022", 10890),
            "maharashtra_share_pct":  NATIONAL_STATS.get("maharashtra_share_pct", 27.0),
            "five_year_avg":          NATIONAL_STATS.get("five_year_avg", 11234),
            "peak_year":              NATIONAL_STATS.get("highest_year", 2015),
            "peak_count":             NATIONAL_STATS.get("highest_count", 12602),
        },
        "maharashtra": {
            **mh_summary,
            "irrigation_pct":        18.3,
            "national_irrigation_avg": 47.0,
            "cotton_dependency_pct": 62.0,
            "informal_lending_pct":  67.0,
        },
        "yearly_trend": YEARLY_TREND,
        "correlations": compute_correlations(DISTRICTS),
    })


@stats_bp.route("/statewise")
def get_statewise():
    """
    Returns all states sorted by suicide count descending.
    Used by Dashboard > State Comparison tab.
    """
    sorted_states = sorted(STATES, key=lambda s: s.get("suicides_2022", 0), reverse=True)
    return jsonify({
        "states": sorted_states,
        "count":  len(sorted_states),
        "maharashtra_rank": 1,
    })
