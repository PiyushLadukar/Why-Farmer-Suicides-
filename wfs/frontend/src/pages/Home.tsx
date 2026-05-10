import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../components/Cards/StatCard'
import { DISTRICTS } from '../data/districts'
import { getRiskColor, getRiskLabel, getRiskBg } from '../utils/colors'

const top5 = [...DISTRICTS].sort((a, b) => b.suicides - a.suicides).slice(0, 5)

/* ── SVG icons ───────────────────────────────────────────────────────────── */
const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)
const DebtIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)
const CropIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V2"/>
    <path d="M17 7c0-2.8-2.2-5-5-5S7 4.2 7 7c2.8 0 5-2.2 5-5"/>
    <path d="M17 12c0-2.8-2.2-5-5-5S7 9.2 7 12c2.8 0 5-2.2 5-5"/>
  </svg>
)
const WaterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
  </svg>
)
const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

const CAUSES = [
  { Icon: MapPinIcon, color: '#ef4444', bg: '#fef2f2', cat: 'Regional',   title: 'Vidarbha: 52% of Suicides',      desc: 'Amravati & Yavatmal dominate despite hosting just 28% of farmers.' },
  { Icon: DebtIcon,   color: '#f97316', bg: '#fff7ed', cat: 'Debt',       title: 'Informal Loans at 36% Interest',  desc: '67% borrow from moneylenders — debt stands at 3.6× annual income.' },
  { Icon: CropIcon,   color: '#eab308', bg: '#fefce8', cat: 'Cotton',     title: 'BT Cotton Costs Up 340%',         desc: 'MSP rose only 45% while input costs tripled, wiping all profit margins.' },
  { Icon: WaterIcon,  color: '#3b82f6', bg: '#eff6ff', cat: 'Irrigation', title: '18% vs 47% National Average',     desc: "Maharashtra's irrigation gap leaves farmers 100% rainfall-dependent." },
]

/* ── Animated counter ────────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1800) {
  const [val, setVal] = useState(0)
  const raf = useRef<number>(0)
  useEffect(() => {
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(e * target))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, duration])
  return val
}

/* ── Scroll-triggered visibility ─────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function Home() {
  const count1 = useCountUp(2942)
  const count2 = useCountUp(27)
  const { ref: causesRef, inView: causesIn } = useInView()
  const { ref: statsRef,  inView: statsIn  } = useInView()
  const { ref: distRef,   inView: distIn   } = useInView()

  return (
    <div>

      {/* ══ HERO ════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-white min-h-[88vh] flex flex-col justify-center">

        {/* Floating blobs */}
        {[
          { w: 180, h: 180, top: '8%',   left: '3%',   delay: '0s',    dur: '7s'  },
          { w: 90,  h: 90,  top: '62%',  left: '7%',   delay: '1.2s',  dur: '9s'  },
          { w: 140, h: 140, top: '12%',  right: '5%',  delay: '0.6s',  dur: '8s'  },
          { w: 65,  h: 65,  top: '72%',  right: '10%', delay: '2s',    dur: '6s'  },
          { w: 200, h: 200, bottom: '4%',left: '38%',  delay: '0.3s',  dur: '11s' },
        ].map((b, i) => (
          <div key={i} className="absolute rounded-full bg-orange-200 opacity-30 animate-float pointer-events-none"
            style={{ width: b.w, height: b.h, top: b.top, left: (b as any).left, right: (b as any).right, bottom: (b as any).bottom, animationDelay: b.delay, animationDuration: b.dur }} />
        ))}

        {/* Blurred background circles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -left-24 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/4 -right-24 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-orange-200 text-orange-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-8 shadow-sm"
            style={{ animation: 'fadeSlide 0.6s ease-out both' }}>
            <span className="w-2 h-2 bg-orange-500 rounded-full inline-block" />
            Maharashtra · Data-Driven Crisis Analysis · 2014–2023
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6"
            style={{ animation: 'fadeSlide 0.7s ease-out 0.1s both' }}
          >
            Why Do Maharashtra's{' '}
            <span className="relative inline-block">
              <span className="text-orange-500">Farmers</span>
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M2 6 Q50 2 100 5 Q150 8 198 4" stroke="#f97316" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
            {' '}Die by{' '}
            <span className="text-red-500">Suicide?</span>
          </h1>

          <p
            className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-4"
            style={{ animation: 'fadeSlide 0.7s ease-out 0.2s both' }}
          >
            Maharashtra accounts for{' '}
            <strong className="text-orange-600">27% of India's farmer suicides</strong>
            {' '}— more than any other state. This platform uses real government data to uncover why.
          </p>

          {/* Live numbers */}
          <div
            className="flex items-center justify-center gap-8 my-8"
            style={{ animation: 'fadeSlide 0.7s ease-out 0.3s both' }}
          >
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-red-500 leading-none tabular-nums">
                {count1.toLocaleString()}
              </div>
              <div className="text-slate-400 text-xs mt-1.5">deaths in 2022 alone</div>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-orange-500 leading-none tabular-nums">
                {count2}%
              </div>
              <div className="text-slate-400 text-xs mt-1.5">of India's total</div>
            </div>
          </div>

          {/* CTA buttons */}
          <div
            className="flex gap-3 justify-center flex-wrap"
            style={{ animation: 'fadeSlide 0.7s ease-out 0.4s both' }}
          >
            <Link to="/dashboard"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-xl text-sm shadow-lg shadow-orange-200 hover:shadow-orange-300 transition-all duration-200 no-underline hover:-translate-y-0.5">
              Explore the Data
              <ArrowRight />
            </Link>
            <Link to="/explorer"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-7 py-3 rounded-xl text-sm border border-slate-300 hover:border-slate-400 transition-all duration-200 no-underline hover:-translate-y-0.5">
              View Raw Data
            </Link>
          </div>

          {/* Scroll hint */}
          <div className="mt-14 flex flex-col items-center gap-1 animate-bounce opacity-40">
            <span className="text-slate-400 text-xs">scroll</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ══════════════════════════════════════════════════════ */}
      <section ref={statsRef} className="bg-white border-y border-slate-200 px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {statsIn && (
            <>
              <StatCard label="Farmer Suicides (2022)" value={2942}   color="#ef4444" />
              <StatCard label="National Share"          value={27}     suffix="%" color="#f97316" />
              <StatCard label="Avg Vidarbha Debt"       value={174000} prefix="₹" color="#eab308" />
              <StatCard label="Districts Analyzed"      value={33}     color="#22c55e" />
              <StatCard label="Irrigation Coverage"     value={18}     suffix="%" color="#3b82f6" />
            </>
          )}
        </div>
      </section>

      {/* ══ ROOT CAUSES ════════════════════════════════════════════════════ */}
      <section ref={causesRef} className="bg-slate-50 px-6 py-14">
        <div className="max-w-5xl mx-auto">

          <div className={`text-center mb-10 transition-all duration-700 ${causesIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">The Root Causes</h2>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">
              Four compounding factors that trap Maharashtra's farmers in a cycle of distress
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAUSES.map(({ Icon, color, bg, cat, title, desc }, i) => (
              <Link key={title} to="/dashboard"
                className={`block no-underline group bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${causesIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: bg, color }}>
                  <Icon />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color }}>{cat}</div>
                <h3 className="text-slate-900 text-sm font-semibold mb-2 leading-snug group-hover:text-orange-600 transition-colors">{title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center gap-1 text-xs font-semibold" style={{ color }}>
                  See analysis <ArrowRight />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TOP DISTRICTS ══════════════════════════════════════════════════ */}
      <section ref={distRef} className="bg-white px-6 py-14">
        <div className="max-w-5xl mx-auto">

          <div className={`mb-8 transition-all duration-700 ${distIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Most Affected Districts</h2>
            <p className="text-slate-500 text-sm">Top 5 by farmer suicide count (2022) — all in Vidarbha & Marathwada</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {top5.map((d, i) => (
              <div key={d.district}
                className={`bg-white rounded-2xl border border-slate-200 shadow-sm p-4 hover:shadow-md transition-all duration-300 ${distIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 70}ms`, borderLeft: `3px solid ${getRiskColor(d.risk_score)}` }}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-slate-400 text-xs font-bold">#{i + 1}</span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                    style={{ background: getRiskBg(d.risk_score), color: getRiskColor(d.risk_score) }}>
                    {getRiskLabel(d.risk_score)}
                  </span>
                </div>
                <h3 className="text-slate-900 text-sm font-bold mb-1">{d.district}</h3>
                <div className="text-3xl font-extrabold leading-none mb-1"
                  style={{ color: getRiskColor(d.risk_score) }}>
                  {d.suicides}
                </div>
                <div className="text-slate-400 text-xs mb-3">suicides 2022</div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Debt</span>
                    <span className="font-semibold text-slate-700">₹{Math.round(d.debt_avg_inr / 1000)}k</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Irrigation</span>
                    <span className="font-semibold text-slate-700">{d.irrigation_pct}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/dashboard"
              className="inline-flex items-center gap-2 bg-white hover:bg-orange-50 text-orange-500 border border-orange-300 hover:border-orange-400 font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-200 no-underline">
              View All 33 Districts <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ CRISIS BANNER ══════════════════════════════════════════════════ */}
      <section className="bg-red-50 border-y border-red-200 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-4 flex-wrap">
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div>
            <p className="text-red-800 font-semibold text-sm">Research & education platform — not affiliated with any government body</p>
            <p className="text-red-500 text-xs mt-0.5">
              Crisis helplines: iCall <strong>9152987821</strong> · Vandrevala Foundation <strong>1860-2662-345</strong> (24/7, free)
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}