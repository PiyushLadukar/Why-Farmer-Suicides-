import { useState } from 'react'
export interface InsightData {
  id: number; category: string; title: string; summary: string
  severity: 'critical'|'high'|'medium'; confidence: number; recommendation: string; icon: string
}
const SEV: Record<string,{bg:string,text:string,border:string}> = {
  critical: { bg:'bg-red-50',    text:'text-red-700',    border:'border-red-300' },
  high:     { bg:'bg-orange-50', text:'text-orange-700', border:'border-orange-300' },
  medium:   { bg:'bg-yellow-50', text:'text-yellow-700', border:'border-yellow-300' },
}
const BAR: Record<string,string> = { critical:'bg-red-500', high:'bg-orange-500', medium:'bg-yellow-400' }
export default function InsightCard({ insight }: { insight: InsightData }) {
  const [open, setOpen] = useState(false)
  const s = SEV[insight.severity] ?? SEV.medium
  return (
    <div onClick={() => setOpen(!open)}
      className={`rounded-xl border p-5 cursor-pointer transition-all duration-200 bg-white hover:shadow-md ${open ? `${s.border} shadow-sm` : 'border-slate-200'}`}>
      <div className="flex items-start gap-3 mb-3">
        <span className="text-2xl flex-shrink-0 mt-0.5">{insight.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>
              {insight.severity}
            </span>
            <span className="text-slate-400 text-xs">{insight.category}</span>
            <span className="ml-auto text-slate-400 text-xs">{insight.confidence}% confidence</span>
          </div>
          <h3 className="text-slate-900 text-sm font-semibold leading-snug">{insight.title}</h3>
        </div>
        <span className="text-slate-400 text-xs flex-shrink-0">{open?'▲':'▼'}</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100 mb-2">
        <div className={`h-full rounded-full transition-all duration-700 ${BAR[insight.severity]}`}
          style={{ width: `${insight.confidence}%` }} />
      </div>
      {open && (
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <p className="text-slate-600 text-sm leading-relaxed">{insight.summary}</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <span className="text-blue-600 text-xs font-bold block mb-1">💡 RECOMMENDATION</span>
            <p className="text-blue-700 text-xs leading-relaxed">{insight.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  )
}
