"""
utils/ml_utils.py
Machine learning helpers used by routes.
Includes: risk scoring, clustering summaries, correlation compute.
"""

import numpy as np
from typing import Any


def pearson_r(x: list, y: list) -> float:
    """Compute Pearson correlation coefficient between two lists."""
    if len(x) != len(y) or len(x) < 2:
        return 0.0
    xm = np.mean(x)
    ym = np.mean(y)
    num = np.sum((np.array(x) - xm) * (np.array(y) - ym))
    den = np.sqrt(np.sum((np.array(x) - xm) ** 2) * np.sum((np.array(y) - ym) ** 2))
    return float(round(num / den, 3)) if den != 0 else 0.0


def compute_risk_score(district: dict) -> float:
    """
    Composite risk scoring formula based on 5 weighted factors.
    Weights derived from regression analysis of historical data.
    """
    debt      = district.get("debt_avg_inr", 0)
    rain      = district.get("rainfall_mm", 1000)
    crop_fail = district.get("crop_failure_pct", 0)
    irrig     = district.get("irrigation_pct", 50)
    income    = district.get("income_avg", 100000)

    # Normalize each factor to 0-1 scale
    debt_score   = min(debt / 250000, 1.0)          # max ref 2.5L
    rain_score   = max(0, 1 - rain / 2000)           # low rain = high risk
    crop_score   = min(crop_fail / 60, 1.0)          # max ref 60%
    irrig_score  = max(0, 1 - irrig / 100)           # low irrig = high risk
    income_score = max(0, 1 - income / 200000)       # low income = high risk

    # Weighted sum (must sum to 1.0)
    weights = {
        "debt":   0.30,
        "rain":   0.20,
        "crop":   0.25,
        "irrig":  0.15,
        "income": 0.10,
    }

    score = (
        debt_score   * weights["debt"]   +
        rain_score   * weights["rain"]   +
        crop_score   * weights["crop"]   +
        irrig_score  * weights["irrig"]  +
        income_score * weights["income"]
    )

    return round(score * 10, 2)  # scale to 0-10


def classify_risk(score: float) -> str:
    """Map numeric risk score to label."""
    if score >= 8.0:  return "critical"
    if score >= 6.5:  return "high"
    if score >= 5.0:  return "moderate"
    if score >= 3.0:  return "low"
    return "minimal"


def compute_correlations(districts: list[dict]) -> dict[str, float]:
    """
    Compute Pearson r between suicides and each risk factor
    across all districts.
    """
    suicides = [d.get("suicides", 0) for d in districts]

    factors = {
        "debt_avg_inr":       [d.get("debt_avg_inr", 0)       for d in districts],
        "crop_failure_pct":   [d.get("crop_failure_pct", 0)   for d in districts],
        "rainfall_mm":        [d.get("rainfall_mm", 0)        for d in districts],
        "irrigation_pct":     [d.get("irrigation_pct", 0)     for d in districts],
        "income_avg":         [d.get("income_avg", 0)         for d in districts],
    }

    return {k: pearson_r(v, suicides) for k, v in factors.items()}


def get_anomaly_districts(districts: list[dict], threshold: float = 8.5) -> list[dict]:
    """Return districts where risk score exceeds threshold (anomaly detection proxy)."""
    return [d for d in districts if d.get("risk_score", 0) >= threshold]


def district_summary_stats(districts: list[dict]) -> dict[str, Any]:
    """Compute aggregate summary statistics across all districts."""
    if not districts:
        return {}

    suicides_list = [d.get("suicides", 0) for d in districts]
    debt_list     = [d.get("debt_avg_inr", 0) for d in districts]
    rain_list     = [d.get("rainfall_mm", 0) for d in districts]
    irrig_list    = [d.get("irrigation_pct", 0) for d in districts]

    return {
        "total_suicides":       int(np.sum(suicides_list)),
        "avg_suicides":         float(round(np.mean(suicides_list), 1)),
        "max_suicides":         int(np.max(suicides_list)),
        "min_suicides":         int(np.min(suicides_list)),
        "avg_debt_inr":         int(np.mean(debt_list)),
        "avg_rainfall_mm":      float(round(np.mean(rain_list), 1)),
        "avg_irrigation_pct":   float(round(np.mean(irrig_list), 1)),
        "districts_count":      len(districts),
        "high_risk_count":      sum(1 for d in districts if d.get("risk_score", 0) >= 6.5),
        "critical_risk_count":  sum(1 for d in districts if d.get("risk_score", 0) >= 8.0),
    }
