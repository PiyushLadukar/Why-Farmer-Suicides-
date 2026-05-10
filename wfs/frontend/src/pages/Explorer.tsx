import { useState } from 'react'
import { DISTRICTS } from '../data/districts'
import { getRiskColor, getRiskBg } from '../utils/colors'
import { useDebounce } from '../hooks/useDebounce'
import { exportCSV, exportJSON } from '../utils/exportData'

type SortKey = 'suicides'|'risk_score'|'debt_avg_inr'|'rainfall_mm'|'irrigation_pct'|'income_avg'

export default function Explorer() {
  const [search,setSearch]=useState('')
  const [sortBy,setSortBy]=useState<SortKey>('suicides')
  const [riskF,setRiskF]=useState('all')
  const q=useDebounce(search,200)
  const rMap: Record<string,[number,number]>={critical:[8,99],high:[6.5,8],moderate:[5,6.5],low:[0,5]}
  const filtered=DISTRICTS
    .filter(d=>d.district.toLowerCase().includes(q.toLowerCase()))
    .filter(d=>{if(riskF==='all')return true;const[lo,hi]=rMap[riskF]??[0,99];return d.risk_score>=lo&&d.risk_score<hi})
    .sort((a,b)=>(b[sortBy] as number)-(a[sortBy] as number))

  return (
    <div className="page-wrap">
      <h1 className="section-title text-2xl">Data Explorer</h1>
      <p className="section-subtitle">Search, filter, sort and export Maharashtra district data</p>
      <div className="flex gap-3 mb-5 flex-wrap items-center">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search district..."
          className="input flex-1 min-w-[140px]" />
        <select value={sortBy} onChange={e=>setSortBy(e.target.value as SortKey)} className="select-input">
          <option value="suicides">Sort: Suicides</option>
          <option value="risk_score">Sort: Risk Score</option>
          <option value="debt_avg_inr">Sort: Debt</option>
          <option value="rainfall_mm">Sort: Rainfall</option>
          <option value="irrigation_pct">Sort: Irrigation %</option>
          <option value="income_avg">Sort: Income</option>
        </select>
        <select value={riskF} onChange={e=>setRiskF(e.target.value)} className="select-input">
          <option value="all">All Risk Levels</option>
          <option value="critical">Critical (8+)</option>
          <option value="high">High (6.5–8)</option>
          <option value="moderate">Moderate (5–6.5)</option>
          <option value="low">Low (&lt;5)</option>
        </select>
        <button onClick={()=>exportCSV(filtered)} className="bg-white border border-green-300 text-green-700 px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-green-50 transition-colors">⬇ CSV</button>
        <button onClick={()=>exportJSON(filtered)} className="bg-white border border-blue-300 text-blue-700 px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-blue-50 transition-colors">⬇ JSON</button>
        <span className="text-slate-400 text-sm">{filtered.length} rows</span>
      </div>
      <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
        <table className="table-base" style={{minWidth:720}}>
          <thead>
            <tr>{['District','Suicides','Risk','Rainfall','Avg Debt','Crop Fail','Irrigation','Income'].map(h=>(
              <th key={h}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.map((d,i)=>(
              <tr key={d.district+i}>
                <td className="font-semibold text-slate-800">
                  <span className="w-2 h-2 rounded-sm inline-block mr-2" style={{background:getRiskColor(d.risk_score)}} />
                  {d.district}
                </td>
                <td className="font-bold" style={{color:getRiskColor(d.risk_score)}}>{d.suicides}</td>
                <td><span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{background:getRiskBg(d.risk_score),color:getRiskColor(d.risk_score)}}>{d.risk_score}</span></td>
                <td>{d.rainfall_mm}mm</td>
                <td className={d.debt_avg_inr>150000?'text-red-600 font-medium':''}>₹{d.debt_avg_inr.toLocaleString()}</td>
                <td className={d.crop_failure_pct>40?'text-orange-600 font-medium':''}>{d.crop_failure_pct}%</td>
                <td className={d.irrigation_pct<30?'text-red-600 font-medium':d.irrigation_pct>50?'text-green-600 font-medium':''}>{d.irrigation_pct}%</td>
                <td>₹{d.income_avg.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0&&<div className="text-center text-slate-400 py-12">No districts match your search.</div>}
      </div>
    </div>
  )
}
