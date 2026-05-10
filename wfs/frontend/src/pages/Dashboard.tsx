import { useState } from 'react'
import { BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,ScatterChart,Scatter,LineChart,Line,Legend } from 'recharts'
import { DISTRICTS, YEARLY_TREND } from '../data/districts'
import { getRiskColor, getRiskLabel, getRiskBg } from '../utils/colors'

const STATES = [
  {state:'Maharashtra',suicides:2942,rate:20.3,debt:174000,irrigation:39},
  {state:'MP',suicides:1456,rate:6.9,debt:98000,irrigation:44},
  {state:'Karnataka',suicides:1213,rate:6.7,debt:112000,irrigation:32},
  {state:'AP',suicides:897,rate:5.4,debt:89000,irrigation:45},
  {state:'Telangana',suicides:789,rate:6.6,debt:104000,irrigation:41},
  {state:'Chhattisgarh',suicides:567,rate:6.4,debt:72000,irrigation:38},
  {state:'Tamil Nadu',suicides:456,rate:3.1,debt:134000,irrigation:55},
  {state:'Gujarat',suicides:289,rate:2.9,debt:87000,irrigation:62},
  {state:'Punjab',suicides:198,rate:4.4,debt:198000,irrigation:98},
  {state:'Rajasthan',suicides:245,rate:1.4,debt:76000,irrigation:41},
]
const CORR = [
  {factor:'Debt Burden',r:0.87,color:'#ef4444'},
  {factor:'Low Farm Income',r:0.85,color:'#f97316'},
  {factor:'Crop Failure Rate',r:0.82,color:'#f59e0b'},
  {factor:'Low Irrigation',r:0.79,color:'#eab308'},
  {factor:'Rainfall Deficit',r:0.76,color:'#84cc16'},
  {factor:'Cotton Monoculture',r:0.71,color:'#22c55e'},
  {factor:'Informal Credit',r:0.68,color:'#3b82f6'},
  {factor:'Small Holdings',r:0.62,color:'#a78bfa'},
]
type Tab = 'overview'|'districts'|'statewise'|'correlations'|'trends'

export default function Dashboard() {
  const [tab, setTab] = useState<Tab>('overview')
  const [sortBy, setSortBy] = useState<keyof typeof DISTRICTS[0]>('suicides')
  const [sel, setSel] = useState<typeof DISTRICTS[0]|null>(null)
  const sorted = [...DISTRICTS].sort((a,b)=>(b[sortBy] as number)-(a[sortBy] as number))
  const TABS:Tab[] = ['overview','districts','statewise','correlations','trends']

  const TT = { contentStyle:{background:'#fff',border:'1px solid #e2e8f0',borderRadius:10,boxShadow:'0 4px 6px -1px rgba(0,0,0,.08)'} }

  return (
    <div className="page-wrap">
      <h1 className="section-title text-2xl">Analytics Dashboard</h1>
      <p className="section-subtitle">Interactive analysis of Maharashtra farmer suicide data</p>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap border transition-all ${
              tab===t?'bg-orange-500 text-white border-orange-500':'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
            }`}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {tab==='overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="card">
              <h3 className="text-slate-900 font-semibold mb-1">Yearly Trend 2014–2023</h3>
              <p className="text-slate-400 text-xs mb-4">Total farmer suicides in Maharashtra per year</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={YEARLY_TREND} margin={{top:5,right:10,left:-20,bottom:5}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{fill:'#94a3b8',fontSize:11}} />
                  <YAxis tick={{fill:'#94a3b8',fontSize:11}} />
                  <Tooltip {...TT} />
                  <Bar dataKey="suicides" fill="#f97316" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-slate-900 font-semibold mb-1">Debt vs Suicides (r = 0.87)</h3>
              <p className="text-slate-400 text-xs mb-4">Average debt burden vs suicide count per district</p>
              <ResponsiveContainer width="100%" height={200}>
                <ScatterChart margin={{top:5,right:10,left:-20,bottom:5}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="debt_avg_inr" name="Debt" tick={{fill:'#94a3b8',fontSize:10}} tickFormatter={v=>`₹${Math.round(v/1000)}k`} />
                  <YAxis dataKey="suicides" name="Suicides" tick={{fill:'#94a3b8',fontSize:10}} />
                  <Tooltip {...TT} />
                  <Scatter data={DISTRICTS} fill="#f97316" opacity={0.75} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-slate-900 font-semibold mb-1">Irrigation vs Suicides (r = −0.79)</h3>
              <p className="text-slate-400 text-xs mb-4">Higher irrigation → fewer suicides</p>
              <ResponsiveContainer width="100%" height={200}>
                <ScatterChart margin={{top:5,right:10,left:-20,bottom:5}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="irrigation_pct" name="Irrigation %" tick={{fill:'#94a3b8',fontSize:10}} tickFormatter={v=>`${v}%`} />
                  <YAxis dataKey="suicides" tick={{fill:'#94a3b8',fontSize:10}} />
                  <Tooltip {...TT} />
                  <Scatter data={DISTRICTS} fill="#3b82f6" opacity={0.75} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-slate-900 font-semibold mb-1">District Risk Heatmap</h3>
              <p className="text-slate-400 text-xs mb-4">Click a district for full profile</p>
              <div className="grid grid-cols-6 gap-1">
                {[...DISTRICTS].sort((a,b)=>b.risk_score-a.risk_score).slice(0,30).map(d=>(
                  <div key={d.district} title={`${d.district}: ${d.risk_score}/10`}
                    onClick={()=>setTab('districts')}
                    className="rounded text-center cursor-pointer transition-transform hover:scale-110 py-1"
                    style={{background:getRiskColor(d.risk_score),opacity:0.4+d.risk_score/14}}>
                    <div className="text-white text-xs font-bold leading-none">{d.risk_score}</div>
                    <div className="text-white/80 text-[9px] leading-none mt-0.5 px-0.5 truncate">{d.district.slice(0,5)}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-3 flex-wrap">
                {[['Critical','#ef4444'],['High','#f97316'],['Moderate','#eab308'],['Low','#22c55e']].map(([l,c])=>(
                  <span key={l} className="flex items-center gap-1 text-slate-500 text-xs">
                    <span className="w-2 h-2 rounded-sm inline-block" style={{background:c}} />{l}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="card">
            <h3 className="text-slate-900 font-semibold mb-4">Key Correlation Factors (Pearson r with suicides)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CORR.map(c=>(
                <div key={c.factor}>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-600 text-xs">{c.factor}</span>
                    <span className="text-xs font-bold" style={{color:c.color}}>r = {c.r}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full">
                    <div className="h-full rounded-full transition-all duration-700" style={{width:`${c.r*100}%`,background:c.color}} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab==='districts' && (
        <div>
          <div className="flex gap-3 mb-5 flex-wrap items-center">
            <select value={String(sortBy)} onChange={e=>setSortBy(e.target.value as keyof typeof DISTRICTS[0])}
              className="select-input">
              <option value="suicides">Sort: Suicides</option>
              <option value="risk_score">Sort: Risk Score</option>
              <option value="debt_avg_inr">Sort: Debt</option>
              <option value="crop_failure_pct">Sort: Crop Failure</option>
              <option value="irrigation_pct">Sort: Irrigation</option>
            </select>
            <span className="text-slate-400 text-sm">{sorted.length} districts</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {sorted.map(d=>(
              <div key={d.district} onClick={()=>setSel(sel?.district===d.district?null:d)}
                className="bg-white rounded-xl border shadow-sm p-4 cursor-pointer hover:shadow-md transition-all"
                style={{borderLeft:`3px solid ${getRiskColor(d.risk_score)}`,
                  borderColor: sel?.district===d.district ? getRiskColor(d.risk_score) : '#e2e8f0'}}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-slate-900 text-sm font-bold">{d.district}</h3>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                    style={{background:getRiskBg(d.risk_score),color:getRiskColor(d.risk_score)}}>
                    {getRiskLabel(d.risk_score)}
                  </span>
                </div>
                <div className="text-2xl font-extrabold mb-1" style={{color:getRiskColor(d.risk_score)}}>{d.suicides}</div>
                <div className="grid grid-cols-2 gap-1 text-xs text-slate-400 mt-2">
                  <span>Risk: {d.risk_score}</span><span>Rain: {d.rainfall_mm}mm</span>
                  <span>Debt: ₹{Math.round(d.debt_avg_inr/1000)}k</span><span>Irrig: {d.irrigation_pct}%</span>
                </div>
              </div>
            ))}
          </div>
          {sel && (
            <div className="mt-5 card" style={{borderColor:getRiskColor(sel.risk_score),borderWidth:1.5}}>
              <h3 className="text-slate-900 text-lg font-bold mb-4">📍 {sel.district} — Detailed Profile</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  ['Suicides (2022)',sel.suicides,getRiskColor(sel.risk_score)],
                  ['Risk Score',`${sel.risk_score}/10`,getRiskColor(sel.risk_score)],
                  ['Avg Debt',`₹${sel.debt_avg_inr.toLocaleString()}`,'#eab308'],
                  ['Rainfall',`${sel.rainfall_mm}mm`,'#3b82f6'],
                  ['Irrigation',`${sel.irrigation_pct}%`,'#22c55e'],
                  ['Crop Failure',`${sel.crop_failure_pct}%`,'#f97316'],
                  ['Avg Income',`₹${sel.income_avg.toLocaleString()}`,'#a78bfa'],
                  ['Debt:Income',`${(sel.debt_avg_inr/sel.income_avg).toFixed(1)}×`,'#ef4444'],
                ].map(([l,v,c])=>(
                  <div key={String(l)} className="bg-slate-50 rounded-lg p-3 text-center border border-slate-200">
                    <div className="text-base font-bold" style={{color:String(c)}}>{v}</div>
                    <div className="text-slate-500 text-xs mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab==='statewise' && (
        <div className="space-y-5">
          <div className="card">
            <h3 className="text-slate-900 font-semibold mb-4">State-wise Farmer Suicides (2022)</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={STATES} layout="vertical" margin={{top:5,right:50,left:80,bottom:5}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{fill:'#94a3b8',fontSize:11}} />
                <YAxis type="category" dataKey="state" tick={{fill:'#475569',fontSize:11}} width={90} />
                <Tooltip {...TT} />
                <Bar dataKey="suicides" radius={[0,4,4,0]}>
                  {STATES.map((_,i)=>(
                    <rect key={i} fill={i===0?'#ef4444':'#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="overflow-x-auto card p-0">
            <table className="table-base">
              <thead><tr><th>State</th><th>Suicides</th><th>Rate/Lakh</th><th>Avg Debt</th><th>Irrigation %</th></tr></thead>
              <tbody>
                {STATES.map((s,i)=>(
                  <tr key={s.state} className={i===0?'bg-red-50':''}>
                    <td className={`font-medium ${i===0?'text-red-600':'text-slate-800'}`}>{s.state}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 bg-slate-100 rounded-full w-16">
                          <div className="h-full rounded-full" style={{width:`${(s.suicides/2942)*100}%`,background:i===0?'#ef4444':'#94a3b8'}} />
                        </div>
                        <span className={`font-bold ${i===0?'text-red-600':''}`}>{s.suicides.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className={`font-bold ${s.rate>10?'text-red-500':s.rate>5?'text-orange-500':'text-green-600'}`}>{s.rate}</td>
                    <td className="text-slate-600">₹{Math.round(s.debt/1000)}k</td>
                    <td><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.irrigation>50?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>{s.irrigation}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab==='correlations' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            {x:'debt_avg_inr',y:'suicides',xL:'Avg Debt (₹)',title:'Debt vs Suicides',r:'0.87',color:'#ef4444'},
            {x:'crop_failure_pct',y:'suicides',xL:'Crop Failure %',title:'Crop Failure vs Suicides',r:'0.82',color:'#f97316'},
            {x:'irrigation_pct',y:'suicides',xL:'Irrigation %',title:'Irrigation vs Suicides',r:'−0.79',color:'#3b82f6'},
            {x:'income_avg',y:'suicides',xL:'Avg Income (₹)',title:'Income vs Suicides',r:'−0.85',color:'#22c55e'},
          ].map(({x,y,xL,title,r,color})=>(
            <div key={title} className="card">
              <h3 className="text-slate-900 font-semibold mb-1">{title}</h3>
              <p className="text-slate-400 text-xs mb-4">Pearson r = <span style={{color}} className="font-bold">{r}</span></p>
              <ResponsiveContainer width="100%" height={200}>
                <ScatterChart margin={{top:5,right:10,left:-20,bottom:5}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey={x} name={xL} tick={{fill:'#94a3b8',fontSize:10}}
                    tickFormatter={v=>x.includes('inr')||x.includes('income')?`₹${Math.round(v/1000)}k`:`${v}%`} />
                  <YAxis dataKey={y} tick={{fill:'#94a3b8',fontSize:10}} />
                  <Tooltip {...TT} />
                  <Scatter data={DISTRICTS} fill={color} opacity={0.75} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      )}

      {tab==='trends' && (
        <div className="space-y-5">
          <div className="card">
            <h3 className="text-slate-900 font-semibold mb-1">Suicides vs Rainfall Deviation (2014–2023)</h3>
            <p className="text-slate-400 text-xs mb-4">Deficit years consistently spike suicides</p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={YEARLY_TREND} margin={{top:5,right:20,left:-10,bottom:5}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{fill:'#94a3b8',fontSize:11}} />
                <YAxis yAxisId="left" tick={{fill:'#94a3b8',fontSize:11}} />
                <YAxis yAxisId="right" orientation="right" tick={{fill:'#94a3b8',fontSize:11}} />
                <Tooltip {...TT} />
                <Legend wrapperStyle={{color:'#64748b',fontSize:12}} />
                <Line yAxisId="left" type="monotone" dataKey="suicides" stroke="#ef4444" strokeWidth={2.5} dot={{fill:'#ef4444',r:3}} name="Suicides" />
                <Line yAxisId="right" type="monotone" dataKey="rainfall_deviation" stroke="#3b82f6" strokeWidth={2} dot={{fill:'#3b82f6',r:3}} name="Rainfall Dev %" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="overflow-x-auto card p-0">
            <table className="table-base">
              <thead><tr><th>Year</th><th>Suicides</th><th>Change</th><th>Rainfall Dev</th><th>Notable Event</th></tr></thead>
              <tbody>
                {YEARLY_TREND.map((y,i)=>{
                  const delta = i>0?y.suicides-YEARLY_TREND[i-1].suicides:0
                  const ev: Record<number,string> = {2015:'Drought+cotton crash',2017:'₹34k cr loan waiver',2019:'Monsoon −18%',2021:'COVID distress',2023:'Policy interventions'}
                  return (
                    <tr key={y.year}>
                      <td className="font-semibold text-slate-800">{y.year}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 bg-slate-100 rounded w-14">
                            <div className="h-full rounded" style={{width:`${(y.suicides/4291)*100}%`,background:y.suicides>3000?'#ef4444':y.suicides>2500?'#f97316':'#22c55e'}} />
                          </div>
                          <span className="text-slate-700 font-medium">{y.suicides.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className={`font-bold text-sm ${i===0?'text-slate-400':delta>0?'text-red-500':'text-green-600'}`}>
                        {i===0?'—':`${delta>0?'+':''}${delta.toLocaleString()}`}
                      </td>
                      <td className={`font-bold ${y.rainfall_deviation<0?'text-red-500':'text-green-600'}`}>
                        {y.rainfall_deviation>0?'+':''}{y.rainfall_deviation}%
                      </td>
                      <td className="text-slate-400 text-xs">{ev[y.year]??'—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
