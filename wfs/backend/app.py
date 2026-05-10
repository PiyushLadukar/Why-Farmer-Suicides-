"""
Why-Farmers-Sucides-? Backend — Flask API
Entry point for all API routes.
Run: python app.py
"""

import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from routes.stats import stats_bp
from routes.maharashtra import maharashtra_bp
from routes.insights import insights_bp
from routes.search import search_bp

load_dotenv()

app = Flask(__name__)

# ── CORS ──────────────────────────────────────────────────────────────────────
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    os.getenv("FRONTEND_URL", "https://Why-Farmers-Sucides-?.vercel.app"),
]
CORS(app, resources={r"/api/*": {"origins": allowed_origins}})

# ── Register Blueprints ───────────────────────────────────────────────────────
app.register_blueprint(stats_bp,       url_prefix="/api")
app.register_blueprint(maharashtra_bp, url_prefix="/api")
app.register_blueprint(insights_bp,    url_prefix="/api")
app.register_blueprint(search_bp,      url_prefix="/api")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "service": "Why-Farmers-Sucides-? API", "version": "1.0.0"})


@app.route("/")
def root():
    return jsonify({
        "name": "Why-Farmers-Sucides-? API",
        "description": "AI-powered farmer suicide analysis for Maharashtra",
        "endpoints": [
            "/api/health",
            "/api/stats",
            "/api/statewise",
            "/api/maharashtra",
            "/api/district/<district_name>",
            "/api/insights",
            "/api/search?q=<term>",
            "/api/citations",
        ]
    })


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found", "status": 404}), 404


@app.errorhandler(500)
def server_error(e):
    return jsonify({"error": "Internal server error", "status": 500}), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_ENV", "development") == "development"
    print(f"\n🌾 Why-Farmers-Sucides-? API starting on http://0.0.0.0:{port}")
    print(f"   Debug: {debug}")
    print(f"   Allowed origins: {allowed_origins}\n")
    app.run(host="0.0.0.0", port=port, debug=debug)
