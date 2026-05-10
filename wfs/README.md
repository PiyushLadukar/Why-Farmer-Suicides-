# 🌾 Why-Farmers-Sucides-? — AI-Powered Farmer Suicide Analysis Platform

> **कृषि दृष्टि** | An open-source civic-tech platform analyzing why Maharashtra accounts for 27% of India's farmer suicides, using AI, NLP, ML, and interactive data visualizations.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0-green)](https://flask.palletsprojects.com/)
[![Python](https://img.shields.io/badge/Python-3.11-blue)](https://python.org/)

---

## 📋 Table of Contents

1. [Project Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Installation](#installation)
6. [Backend Setup](#backend-setup)
7. [Frontend Setup](#frontend-setup)
8. [Notebooks Guide](#notebooks-guide)
9. [API Documentation](#api-documentation)
10. [Deployment Guide](#deployment-guide)
11. [Troubleshooting](#troubleshooting)
12. [Files NOT to Touch](#files-not-to-touch)
13. [Run Sequence](#run-sequence)

---

## 🎯 Project Overview {#overview}

Why-Farmers-Sucides-? is a full-stack data science + civic-tech platform that investigates the root causes of farmer suicides in Maharashtra, India. The platform combines:

- **Statistical analysis** of NCRB data (2014–2023)
- **ML clustering** to identify high-risk districts
- **NLP analysis** of policy documents and news
- **Interactive dashboards** with 15+ chart types
- **AI-generated insights** using Claude API
- **District-level drill-down** analytics

Maharashtra context: 2,942 farmer suicides in 2022 — 27% of India's total, despite having ~8% of the country's farming population.

---

## ✨ Features {#features}

| Feature | Description |
|---|---|
| 🗺️ Interactive Dashboard | District heatmaps, scatter plots, trend charts |
| 🤖 AI Insights | 8 data-backed root-cause analyses |
| 🔍 Data Explorer | Search, filter, sort, export CSV/JSON |
| 📊 State Comparison | Maharashtra vs 14 other states |
| 📈 Correlation Analysis | 8 key factors with Pearson r values |
| 🧠 NLP Analysis | Topic modeling + keyword extraction |
| 🤖 ML Clustering | K-Means district risk clustering |
| 📚 Citations Page | All 8 official data sources |
| 📱 Full Responsiveness | Mobile, tablet, desktop |
| 🚀 Deployable | Vercel (frontend) + Render (backend) |

---

## 🧠 Tech Stack {#tech-stack}

### Frontend
- React 18 + TypeScript + Vite
- TailwindCSS + Framer Motion
- Recharts + Chart.js
- Axios + React Router v6

### Backend
- Python 3.11 + Flask 3.0
- Flask-CORS + Pandas + NumPy
- Scikit-learn + NLTK + WordCloud

### Data Science
- Jupyter Notebooks (7 notebooks)
- Pandas, Matplotlib, Plotly, Seaborn
- Isolation Forest, KMeans, Linear Regression

---

## 📂 Project Structure {#project-structure}

```
Why-Farmers-Sucides-?/
├── frontend/                    # React + Vite app
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Insights.tsx
│   │   │   ├── Explorer.tsx
│   │   │   ├── Citations.tsx
│   │   │   └── NotFound.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── FooterCredit.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Charts/
│   │   │   │   ├── BarChart.tsx
│   │   │   │   ├── ScatterPlot.tsx
│   │   │   │   ├── LineChart.tsx
│   │   │   │   └── HeatmapGrid.tsx
│   │   │   ├── Cards/
│   │   │   │   ├── StatCard.tsx
│   │   │   │   └── InsightCard.tsx
│   │   │   ├── Map/
│   │   │   │   └── MaharashtraMap.tsx
│   │   │   └── Loader.tsx
│   │   ├── data/
│   │   │   ├── districts.ts
│   │   │   ├── states.ts
│   │   │   └── insights.ts
│   │   ├── hooks/
│   │   │   ├── useApi.ts
│   │   │   └── useDebounce.ts
│   │   ├── utils/
│   │   │   ├── colors.ts
│   │   │   ├── formatters.ts
│   │   │   └── exportData.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── backend/                     # Flask API
│   ├── routes/
│   │   ├── stats.py
│   │   ├── maharashtra.py
│   │   ├── insights.py
│   │   └── search.py
│   ├── utils/
│   │   ├── data_loader.py
│   │   └── ml_utils.py
│   ├── app.py
│   ├── requirements.txt
│   ├── Procfile
│   └── .env.example
│
├── notebooks/                   # Jupyter Notebooks
│   ├── 01_data_collection.ipynb
│   ├── 02_data_cleaning.ipynb
│   ├── 03_eda.ipynb
│   ├── 04_visualization.ipynb
│   ├── 05_nlp_analysis.ipynb
│   ├── 06_ml_models.ipynb
│   └── 07_maharashtra_insights.ipynb
│
├── data/
│   ├── raw/
│   │   ├── ncrb_suicides_2014_2022.csv
│   │   └── maharashtra_districts.csv
│   └── processed/
│       ├── districts_enriched.json
│       ├── statewise_data.json
│       └── insights.json
│
├── docs/
│   └── API.md
│
├── vercel.json
├── render.yaml
├── .gitignore
└── README.md
```

---

## ⚙️ Installation {#installation}

### Prerequisites
- Node.js 18+
- Python 3.11+
- Git

```bash
git clone https://github.com/PiyushLadukar/Why-Farmers-Sucides-?.git
cd Why-Farmers-Sucides-?
```

---

## 🐍 Backend Setup {#backend-setup}

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Linux/Mac)
source venv/bin/activate

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment variables
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# Run the Flask server
python app.py
```

Backend runs at: `http://localhost:5000`

---

## ⚛️ Frontend Setup {#frontend-setup}

```bash
cd frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env:
# VITE_API_URL=http://localhost:5000

# Run development server
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 📓 Notebooks Guide {#notebooks-guide}

Run notebooks in this order:

```bash
cd notebooks
pip install jupyter
jupyter notebook
```

| Order | Notebook | Purpose |
|---|---|---|
| 1 | `01_data_collection.ipynb` | Fetch & save raw NCRB data |
| 2 | `02_data_cleaning.ipynb` | Clean, impute, normalize |
| 3 | `03_eda.ipynb` | Exploratory Data Analysis |
| 4 | `04_visualization.ipynb` | Charts & plots |
| 5 | `05_nlp_analysis.ipynb` | Topic modeling, wordclouds |
| 6 | `06_ml_models.ipynb` | Clustering, regression |
| 7 | `07_maharashtra_insights.ipynb` | Final insights generation |

---

## 📡 API Documentation {#api-documentation}

Base URL: `http://localhost:5000/api`

| Endpoint | Method | Description |
|---|---|---|
| `/api/stats` | GET | National aggregate statistics |
| `/api/statewise` | GET | All states comparison data |
| `/api/maharashtra` | GET | All Maharashtra districts |
| `/api/district/<name>` | GET | Single district deep-dive |
| `/api/insights` | GET | AI-generated insights list |
| `/api/search?q=<term>` | GET | Full-text district search |
| `/api/citations` | GET | Data sources list |

Example:
```bash
curl http://localhost:5000/api/maharashtra
curl http://localhost:5000/api/district/Yavatmal
curl http://localhost:5000/api/search?q=amravati
```

---

## 🚀 Deployment Guide {#deployment-guide}

See detailed steps in **[DEPLOY.md](docs/DEPLOY.md)** or below:

### Deploy Frontend to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Set Root Directory: `frontend`
5. Framework: Vite
6. Add env variable: `VITE_API_URL=https://your-render-url.onrender.com`
7. Deploy

### Deploy Backend to Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo
3. Root Directory: `backend`
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `gunicorn app:app`
6. Add env variable: `ANTHROPIC_API_KEY=your_key`
7. Deploy

---

## 🔧 Troubleshooting {#troubleshooting}

| Issue | Fix |
|---|---|
| CORS errors | Set `FRONTEND_URL` in backend `.env` |
| `Module not found` | Run `pip install -r requirements.txt` |
| Charts not rendering | Check Node version (must be 18+) |
| AI Insights not loading | Add `ANTHROPIC_API_KEY` to `.env` |
| Port already in use | Kill port: `kill -9 $(lsof -ti:5000)` |
| Vite build fails | Delete `node_modules` and run `npm install` |

---

## 🚫 Files NOT to Touch {#files-not-to-touch}

Do NOT manually edit these generated/compiled files:

```
frontend/dist/           # Vite build output — auto-generated
frontend/node_modules/   # npm packages — auto-installed
backend/venv/            # Python venv — auto-created
data/raw/*.csv           # Source data — do not modify
data/processed/*.json    # Generated by notebooks
```

---

## 📋 Run Sequence {#run-sequence}

For first-time setup, follow this exact order:

```
1. git clone repo
2. cd backend && pip install -r requirements.txt
3. cp backend/.env.example backend/.env  → add API keys
4. cd frontend && npm install
5. cd notebooks && run 01 → 07 in order (optional, data is pre-included)
6. Terminal 1: cd backend && python app.py
7. Terminal 2: cd frontend && npm run dev
8. Open http://localhost:5173
```

---

## 👤 Author

**Piyush Ladukar**
- GitHub: [@PiyushLadukar](https://github.com/PiyushLadukar)
- LinkedIn: [linkedin.com/in/piyushladukar](https://linkedin.com/in/piyushladukar)

---

## 📄 License

MIT License — free to use for educational and research purposes.

Data sources: NCRB, NABARD, IMD, Maharashtra Government, RBI, Census of India.
