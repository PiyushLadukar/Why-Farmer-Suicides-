import FooterCredit from './FooterCredit'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <FooterCredit />
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-300">
        Why Farmer Suicides? · Data: NCRB, NABARD, IMD, Maharashtra Govt · 2014–2023 · MIT License
      </div>
    </footer>
  )
}