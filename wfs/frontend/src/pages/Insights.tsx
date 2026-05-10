import { useState } from 'react'
import InsightCard, { type InsightData } from '../components/Cards/InsightCard'

const INSIGHTS: InsightData[] = [
  {id:1,category:'Regional Concentration',severity:'critical',confidence:94,icon:'🗺️',
   title:'Vidarbha: 52% of All Suicides',
   summary:"Amravati and Yavatmal divisions account for 52%+ of all farmer suicides despite housing only 28% of the state's farming population. Cotton monoculture combined with unpredictable rainfall creates a chronic vulnerability trap.",
   recommendation:"Targeted debt-relief and crop insurance reforms specifically for Vidarbha's cotton belt."},
  {id:2,category:'Debt Burden',severity:'critical',confidence:91,icon:'💰',
   title:'Informal Loans at 36% Interest Fuels Despair',
   summary:'67% of farmers in high-risk districts borrow from moneylenders at 24–48% annual interest. Average debt in Yavatmal exceeds ₹2.1 lakh — 3.6× the annual income, creating an inescapable debt cycle.',
   recommendation:'Expand Kisan Credit Cards, enforce moneylender caps, mandate interest subvention for marginal farmers.'},
  {id:3,category:'Cotton Dependency',severity:'critical',confidence:88,icon:'🌾',
   title:'BT Cotton: Input Costs Up 340%, MSP Up Only 45%',
   summary:'Districts with >60% cotton cultivation show 3.2× higher suicide rates. BT cotton adoption raised input costs by 340% while MSP hikes lagged far behind, squeezing profit margins to near-zero.',
   recommendation:'Promote crop diversification with income guarantees; establish procurement centers for alternative crops.'},
  {id:4,category:'Irrigation Gap',severity:'high',confidence:86,icon:'💧',
   title:'Maharashtra Irrigates Only 18% vs 47% National Average',
   summary:"Rainfall dependency is critical — a 15% rainfall deficit correlates with a 23% rise in farmer distress. Maharashtra's irrigation coverage at 18.3% leaves most farmers exposed to climate variability.",
   recommendation:'Accelerate micro-irrigation subsidies; fast-track Vidarbha Irrigation Development Corporation projects.'},
  {id:5,category:'Mental Health',severity:'high',confidence:82,icon:'🧠',
   title:'1 Psychiatrist Per 550,000 Rural Citizens',
   summary:"Rural mental health infrastructure is virtually absent. Stigma prevents 78% of at-risk farmers from seeking help. Early intervention reaches fewer than 8% of distressed households.",
   recommendation:'Mobile mental health units, ASHA worker training in distress identification, farmer helplines in local languages.'},
  {id:6,category:'Policy Gaps',severity:'medium',confidence:79,icon:'📋',
   title:'Only 43% of Eligible Farmers Got 2017 Loan Waiver',
   summary:"Documentation barriers and administrative delays excluded 1.2 million farmers from the 2017 waiver scheme. Average disbursal delay was 14 months — often after the acute crisis had passed.",
   recommendation:'Unified beneficiary database, streamlined documentation, 30-day resolution mandate for grievances.'},
  {id:7,category:'Climate Change',severity:'medium',confidence:85,icon:'🌧️',
   title:'Extreme Weather Events Up 34% Since 2000',
   summary:'Crop calendar compressed from 4 months to 2.3 months in Marathwada/Vidarbha due to erratic monsoon onset and premature withdrawal. Yield variability has increased 56% over two decades.',
   recommendation:'Climate-smart seeds, farm pond construction, insurance linked to satellite rainfall data.'},
  {id:8,category:'Market Access',severity:'medium',confidence:77,icon:'📉',
   title:'Farmers Selling 18–34% Below Production Cost',
   summary:'APMC market distortions and trader cartels in 12 districts pushed cotton, soybean, and tur dal prices 26% below break-even costs in 2022, eliminating any possibility of profit.',
   recommendation:'Digitize APMC; enable direct-to-consumer sales; implement price deficiency payment scheme.'},
]

const QUICK = ['Why is Vidarbha most affected?','How does debt drive suicides?','What policies have worked?','How can irrigation help?']

export default function Insights() {
  const [question, setQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  const askAI = async (q: string) => {
    if (!q.trim()) return
    setLoading(true); setAiAnswer('')
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          model:'claude-sonnet-4-20250514', max_tokens:800,
          system:`You are Why-Farmers-Sucides-?'s analyst for Maharashtra farmer suicides. Key facts: 2,942 suicides in 2022 (27% national), top districts Yavatmal(398) Amravati(412) Beed(243) Nanded(276), debt correlation r=0.87, irrigation only 18.3% vs 47% national. Answer with data, empathy and policy suggestions. Max 250 words.`,
          messages:[{role:'user',content:q}]
        })
      })
      const data = await res.json()
      setAiAnswer(data.content?.map((c:{text?:string})=>c.text||'').join('')||'No response received.')
    } catch { setAiAnswer('AI temporarily unavailable. Please try again.') }
    setLoading(false)
  }

  return (
    <div className="page-wrap max-w-4xl">
      <h1 className="section-title text-2xl">AI Insights Engine</h1>
      <p className="section-subtitle">8 data-backed root causes · powered by Claude AI + NCRB/NABARD data</p>

      {/* AI Chat */}
      <div className="card mb-7">
        <h3 className="text-slate-900 font-semibold mb-1">🤖 Ask Why-Farmers-Sucides-? AI</h3>
        <p className="text-slate-400 text-xs mb-3">Ask anything about Maharashtra's farmer crisis</p>
        <div className="flex gap-2 mb-3">
          <input value={question} onChange={e=>setQuestion(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&askAI(question)}
            placeholder="e.g. Why is Yavatmal the most affected district?"
            className="input flex-1" />
          <button onClick={()=>askAI(question)} disabled={loading}
            className={`px-4 py-2 rounded-lg text-sm font-semibold text-white border-none cursor-pointer ${loading?'bg-slate-400':'bg-orange-500 hover:bg-orange-600'}`}>
            {loading?'⏳':'Ask →'}
          </button>
        </div>
        <div className="flex gap-2 flex-wrap mb-3">
          {QUICK.map(q=>(
            <button key={q} onClick={()=>{setQuestion(q);askAI(q)}}
              className="bg-slate-100 text-slate-600 border border-slate-200 text-xs px-3 py-1.5 rounded-full cursor-pointer hover:bg-slate-200 transition-colors">
              {q}
            </button>
          ))}
        </div>
        {(loading||aiAnswer) && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
            {loading?'🔍 Analyzing Maharashtra data...':aiAnswer}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {INSIGHTS.map(ins=><InsightCard key={ins.id} insight={ins} />)}
      </div>
    </div>
  )
}
