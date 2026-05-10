# 🚀 Why-Farmers-Sucides-? — Complete Deployment Guide

## VERCEL (Frontend) + RENDER (Backend)

---

## STEP 1 — Push to GitHub

```bash
cd Why-Farmers-Sucides-?
git init
git add .
git commit -m "Initial commit — Why-Farmers-Sucides-? v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Why-Farmers-Sucides-?.git
git push -u origin main
```

---

## STEP 2 — Deploy Backend to Render

1. Go to https://render.com → Sign in → **New +** → **Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Name**: `Why-Farmers-Sucides-?-api`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app --workers 2 --timeout 120`
   - **Plan**: Free
4. Add Environment Variables:
   ```
   ANTHROPIC_API_KEY = sk-ant-your-key-here
   FLASK_ENV         = production
   FRONTEND_URL      = https://Why-Farmers-Sucides-?.vercel.app
   ```
5. Click **Create Web Service**
6. Wait ~3 min for build. Note your URL: `https://Why-Farmers-Sucides-?-api.onrender.com`
7. Test: `curl https://Why-Farmers-Sucides-?-api.onrender.com/api/health`

---

## STEP 3 — Deploy Frontend to Vercel

1. Go to https://vercel.com → Sign in → **Add New Project**
2. Import your GitHub repo
3. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variable:
   ```
   VITE_API_URL = https://Why-Farmers-Sucides-?-api.onrender.com
   ```
5. Click **Deploy**
6. Your site: `https://Why-Farmers-Sucides-?.vercel.app`

---

## STEP 4 — Update CORS on Render

After Vercel gives you a URL, go to Render → Environment → update:
```
FRONTEND_URL = https://Why-Farmers-Sucides-?.vercel.app
```
Then **Manual Deploy** → **Deploy latest commit**.

---

## Done! 🎉

- Frontend: https://Why-Farmers-Sucides-?.vercel.app
- API:      https://Why-Farmers-Sucides-?-api.onrender.com/api/health
