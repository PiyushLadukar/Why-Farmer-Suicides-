const CITATIONS = [
  {name:'NCRB – Accidental Deaths & Suicides in India',url:'https://ncrb.gov.in/',years:'2014–2022',org:'National Crime Records Bureau, MHA',desc:'Primary source for district-wise and state-wise farmer suicide counts, disaggregated by cause, gender, and land holding size.'},
  {name:'NABARD All India Rural Financial Inclusion Survey',url:'https://www.nabard.org/',years:'2016–17, 2021–22',org:'NABARD',desc:'Comprehensive data on agricultural credit, debt levels, informal lending rates, and Kisan Credit Card coverage across states.'},
  {name:'Ministry of Agriculture – Crop Statistics',url:'https://eands.dacnet.nic.in/',years:'2005–2023',org:'Govt. of India, MoA&FW',desc:'Area, production, yield data by crop and district; MSP trends; crop failure declarations by state governments.'},
  {name:'India Meteorological Department – Rainfall Data',url:'https://imd.gov.in/',years:'1990–2023',org:'IMD, Ministry of Earth Sciences',desc:'District-wise annual and seasonal rainfall data, drought years, and El Niño impact records for Maharashtra.'},
  {name:'Maharashtra Govt. – Directorate of Economics & Statistics',url:'https://mahastat.maharashtra.gov.in/',years:'2014–2022',org:'Maharashtra State Government',desc:'State-specific agricultural statistics, irrigation coverage, farmer income surveys, and agro-industrial data.'},
  {name:'RBI – Handbook of Statistics on Indian States',url:'https://rbi.org.in/',years:'2010–2023',org:'Reserve Bank of India',desc:'State-wise agricultural credit flow, institutional vs non-institutional borrowing patterns, interest rate data.'},
  {name:'Census of India – Agricultural Census 2011',url:'https://censusindia.gov.in/',years:'2011',org:'Office of the Registrar General, India',desc:'Land holding size distribution, marginal/small/large farmer counts, irrigation source data at district level.'},
  {name:'Swaminathan Commission Report (NCF)',url:'https://iari.res.in/',years:'2004–2006',org:'National Commission on Farmers',desc:'Landmark report diagnosing structural causes of farmer distress — the most comprehensive policy analysis available.'},
]
export default function Citations() {
  return (
    <div className="page-wrap max-w-3xl">
      <h1 className="section-title text-2xl">Data Sources & Citations</h1>
      <p className="section-subtitle">All data sourced from official government and research institutions</p>
      <div className="flex flex-col gap-4">
        {CITATIONS.map((c,i)=>(
          <div key={i} className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-medium">{c.years}</span>
                  <span className="text-slate-400 text-xs">{c.org}</span>
                </div>
                <h3 className="text-slate-900 text-sm font-semibold mb-1 leading-snug">{c.name}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{c.desc}</p>
              </div>
              <a href={c.url} target="_blank" rel="noopener noreferrer"
                className="flex-shrink-0 bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg text-xs no-underline whitespace-nowrap hover:bg-blue-100 transition-colors">
                Visit ↗
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mt-6">
        <h3 className="text-amber-700 text-sm font-semibold mb-2">📌 Data Disclaimer</h3>
        <p className="text-amber-700 text-xs leading-relaxed">
          All data in Why-Farmers-Sucides-? is sourced from publicly available government datasets and peer-reviewed research.
          District-level aggregations may differ slightly from official publications due to data cleaning and imputation.
          This platform is for educational and policy research purposes only.
        </p>
      </div>
    </div>
  )
}
