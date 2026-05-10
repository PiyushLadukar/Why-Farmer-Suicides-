import { Link } from 'react-router-dom'
import StatCard from '../components/Cards/StatCard'
import { DISTRICTS } from '../data/districts'
import { getRiskColor, getRiskLabel, getRiskBg } from '../utils/colors'

const top5 = [...DISTRICTS].sort((a, b) => b.suicides - a.suicides).slice(0, 5)
const PREVIEWS = [
  { icon:'🗺️', cat:'Regional',   title:'Vidarbha: 52% of Suicides',      desc:'Amravati & Yavatmal dominate despite hosting 28% of farmers.' },
  { icon:'💰', cat:'Debt',       title:'Informal Loans at 36% Interest',  desc:'67% of high-risk farmers borrow from moneylenders — debt 3.6× income.' },
  { icon:'🌾', cat:'Cotton',     title:'BT Cotton Costs Up 340%',         desc:'MSP rose only 45% as input costs tripled, wiping profit margins.' },
  { icon:'💧', cat:'Irrigation', title:'18% vs 47% National Average',     desc:'Maharashtra irrigation gap leaves farmers 100% rainfall-dependent.' },
]

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden px-6 py-20 text-center bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(249,115,22,0.08)_0%,transparent_60%)]" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="text-5xl mb-3">🌾</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight">KrishiDrishti</h1>
          <p className="text-slate-500 text-lg mb-2">कृषि दृष्टि — AI-Powered Agricultural Crisis Analysis</p>
          <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
            Understanding why Maharashtra accounts for <strong className="text-orange-600">27% of India's farmer suicides</strong> through district data, ML clustering, and AI insights.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/dashboard" className="btn-primary">Explore Dashboard →</Link>
            <Link to="/insights"  className="btn-outline">AI Insights</Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200 px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard label="Farmer Suicides (2022)" value={2942}   color="#ef4444" />
          <StatCard label="National Share"          value={27}     suffix="%" color="#f97316" />
          <StatCard label="Avg Vidarbha Debt"       value={174000} prefix="₹" color="#eab308" />
          <StatCard label="Districts Analyzed"      value={33}     color="#22c55e" />
          <StatCard label="Irrigation Coverage"     value={18}     suffix="%" color="#3b82f6" />
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title">Most Affected Districts (2022)</h2>
          <p className="section-subtitle">All concentrated in Vidarbha and Marathwada regions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {top5.map((d, i) => (
              <div key={d.district} className="bg-white rounded-xl border shadow-sm p-4"
                style={{ borderLeft: `3px solid ${getRiskColor(d.risk_score)}`, borderColor: '#e2e8f0' }}>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-slate-400 text-xs font-bold">#{i+1}</span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                    style={{ background: getRiskBg(d.risk_score), color: getRiskColor(d.risk_score) }}>
                    {getRiskLabel(d.risk_score)}
                  </span>
                </div>
                <h3 className="text-slate-900 text-sm font-bold mb-1">{d.district}</h3>
                <div className="text-2xl font-extrabold leading-none mb-1" style={{ color: getRiskColor(d.risk_score) }}>{d.suicides}</div>
                <div className="text-slate-400 text-xs">suicides 2022</div>
                <div className="mt-3 grid grid-cols-2 gap-1 text-xs text-slate-400">
                  <span>₹{Math.round(d.debt_avg_inr/1000)}k</span>
                  <span>{d.irrigation_pct}% irrig</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title">Why Maharashtra?</h2>
          <p className="section-subtitle">AI-identified root causes — click any card for full analysis</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {PREVIEWS.map((ins) => (
              <Link key={ins.title} to="/insights" className="block card-hover no-underline">
                <div className="text-2xl mb-2">{ins.icon}</div>
                <div className="text-orange-500 text-xs font-bold uppercase tracking-wide mb-1">{ins.cat}</div>
                <h3 className="text-slate-900 text-sm font-semibold mb-2 leading-snug">{ins.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{ins.desc}</p>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/insights" className="btn-outline">View All 8 AI Insights →</Link>
          </div>
        </div>
      </section>

      <section className="bg-red-50 border-y border-red-200 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-4 flex-wrap">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="text-red-800 font-semibold text-sm">Crisis helplines — India</p>
            <p className="text-red-600 text-xs mt-0.5">iCall: <strong>9152987821</strong> · Vandrevala Foundation: <strong>1860-2662-345</strong> (24/7, free)</p>
          </div>
        </div>
      </section>
    </div>
  )
}
