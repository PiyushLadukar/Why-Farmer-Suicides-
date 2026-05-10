"""
routes/insights.py
AI insights endpoints.

GET  /api/insights           — all 8 pre-computed insights
GET  /api/insights/<id>      — single insight detail
POST /api/insights/ask       — ask Claude about Maharashtra crisis
GET  /api/citations          — data source citations
"""

import os
import json
from flask import Blueprint, jsonify, request
from utils.data_loader import INSIGHTS, KEY_CORRELATIONS, CLUSTER_ANALYSIS, DISTRICTS

insights_bp = Blueprint("insights", __name__)

# ── Cached citations list ─────────────────────────────────────────────────
CITATIONS = [
    {
        "id": 1,
        "name": "NCRB – Accidental Deaths & Suicides in India",
        "url": "https://ncrb.gov.in/",
        "years": "2014–2022",
        "organization": "National Crime Records Bureau, MHA",
        "desc": "Primary source for district-wise and state-wise farmer suicide counts, disaggregated by cause, gender, and land holding size.",
    },
    {
        "id": 2,
        "name": "NABARD All India Rural Financial Inclusion Survey",
        "url": "https://www.nabard.org/",
        "years": "2016–17, 2021–22",
        "organization": "NABARD",
        "desc": "Comprehensive data on agricultural credit, debt levels, informal lending rates, and KCC coverage across states.",
    },
    {
        "id": 3,
        "name": "Ministry of Agriculture – Crop Statistics",
        "url": "https://eands.dacnet.nic.in/",
        "years": "2005–2023",
        "organization": "Govt. of India, MoA&FW",
        "desc": "Area, production, yield data by crop and district; MSP trends; crop failure declarations by state governments.",
    },
    {
        "id": 4,
        "name": "India Meteorological Department – Rainfall Data",
        "url": "https://imd.gov.in/",
        "years": "1990–2023",
        "organization": "IMD, Ministry of Earth Sciences",
        "desc": "District-wise annual and seasonal rainfall data, drought years, El Niño impact records for Maharashtra.",
    },
    {
        "id": 5,
        "name": "Maharashtra Government – Directorate of Economics & Statistics",
        "url": "https://mahastat.maharashtra.gov.in/",
        "years": "2014–2022",
        "organization": "Maharashtra State Govt.",
        "desc": "State-specific agricultural statistics, irrigation coverage, farmer income surveys, agro-industrial data.",
    },
    {
        "id": 6,
        "name": "RBI – Handbook of Statistics on Indian States",
        "url": "https://rbi.org.in/",
        "years": "2010–2023",
        "organization": "Reserve Bank of India",
        "desc": "State-wise agricultural credit flow, institutional vs non-institutional borrowing patterns, interest rate data.",
    },
    {
        "id": 7,
        "name": "Census of India – Agricultural Census 2011",
        "url": "https://censusindia.gov.in/",
        "years": "2011",
        "organization": "Office of the Registrar General, India",
        "desc": "Land holding size distribution, marginal/small/large farmer counts, irrigation source data at district level.",
    },
    {
        "id": 8,
        "name": "Swaminathan Commission Report (NCF)",
        "url": "https://iari.res.in/",
        "years": "2004–2006",
        "organization": "National Commission on Farmers",
        "desc": "Landmark report diagnosing structural causes of farmer distress — the most comprehensive policy analysis available.",
    },
]


@insights_bp.route("/insights")
def get_all_insights():
    """Return all AI-generated insights."""
    severity_filter = request.args.get("severity")
    category_filter = request.args.get("category")

    filtered = INSIGHTS[:]
    if severity_filter:
        filtered = [i for i in filtered if i.get("severity") == severity_filter]
    if category_filter:
        filtered = [i for i in filtered if category_filter.lower() in i.get("category", "").lower()]

    return jsonify({
        "insights":        filtered,
        "count":           len(filtered),
        "correlations":    KEY_CORRELATIONS,
        "cluster_analysis": CLUSTER_ANALYSIS,
    })


@insights_bp.route("/insights/<int:insight_id>")
def get_single_insight(insight_id: int):
    """Return a single insight by ID."""
    insight = next((i for i in INSIGHTS if i.get("id") == insight_id), None)
    if not insight:
        return jsonify({"error": f"Insight {insight_id} not found"}), 404
    return jsonify(insight)


@insights_bp.route("/insights/ask", methods=["POST"])
def ask_ai():
    """
    Ask Claude a question about the Maharashtra farmer crisis.
    Requires ANTHROPIC_API_KEY in environment.

    Body: { "question": "Why is Yavatmal most affected?" }
    """
    api_key = os.getenv("ANTHROPIC_API_KEY")
    if not api_key:
        return jsonify({"error": "AI service not configured. Add ANTHROPIC_API_KEY to .env"}), 503

    body = request.get_json(silent=True) or {}
    question = body.get("question", "").strip()
    if not question:
        return jsonify({"error": "question field is required"}), 400
    if len(question) > 1000:
        return jsonify({"error": "question too long (max 1000 chars)"}), 400

    # Build context from live data
    top5 = sorted(DISTRICTS, key=lambda d: d.get("suicides", 0), reverse=True)[:5]
    top5_str = ", ".join(f"{d['district']} ({d['suicides']})" for d in top5)

    system_prompt = f"""You are Why-Farmers-Sucides-?'s AI analyst — an expert on Maharashtra's farmer suicide crisis.

Live Data Context (2022):
- Maharashtra: 2,942 farmer suicides (27% of India's total)
- Top 5 districts: {top5_str}
- Key correlations: debt (r=0.87), crop failure (r=0.82), irrigation gap (r=-0.79)
- Vidarbha: avg debt ₹2.1L, informal lending 36% interest, cotton monoculture
- Maharashtra irrigation: 18.3% vs national 47% average
- 67% farmers in high-risk districts borrow from informal sources

Answer the user's question with specific data, empathy, and actionable policy recommendations.
Be concise (max 300 words). Use ₹ for currency, mention specific districts when relevant."""

    try:
        import anthropic
        client = anthropic.Anthropic(api_key=api_key)
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=600,
            system=system_prompt,
            messages=[{"role": "user", "content": question}],
        )
        answer = message.content[0].text
        return jsonify({
            "question": question,
            "answer":   answer,
            "model":    "claude-sonnet-4-20250514",
        })
    except Exception as e:
        return jsonify({"error": f"AI request failed: {str(e)}"}), 500


@insights_bp.route("/citations")
def get_citations():
    """Return all data source citations."""
    return jsonify({
        "citations": CITATIONS,
        "count":     len(CITATIONS),
        "disclaimer": (
            "All data is sourced from official government and research institutions. "
            "District-level aggregations may differ slightly from publications due to "
            "data cleaning and imputation. For official statistics, refer to primary sources."
        ),
    })
