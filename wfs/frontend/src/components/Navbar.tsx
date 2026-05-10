import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',           label: 'Home',          icon: '🏠' },
  { to: '/dashboard',  label: 'Dashboard',     icon: '📊' },
  { to: '/insights',   label: 'AI Insights',   icon: '🤖' },
  { to: '/explorer',   label: 'Data Explorer', icon: '🔍' },
  { to: '/citations',  label: 'Citations',     icon: '📚' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center h-14">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-xl">🌾</span>
          <span className="font-extrabold text-base tracking-tight text-slate-800">
            Krishi<span className="text-orange-500">Drishti</span>
          </span>
        </Link>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1 ml-auto">
          {NAV_LINKS.map(({ to, label, icon }) => (
            <Link key={to} to={to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm no-underline transition-colors ${
                pathname === to
                  ? 'bg-orange-50 text-orange-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}>
              <span className="text-sm">{icon}</span>{label}
            </Link>
          ))}
        </div>
        {/* Hamburger */}
        <button onClick={() => setOpen(!open)}
          className="md:hidden ml-auto text-slate-600 text-xl bg-transparent border-none cursor-pointer p-1">
          {open ? '✕' : '☰'}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pb-3">
          {NAV_LINKS.map(({ to, label, icon }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className={`flex items-center gap-2 py-2.5 text-sm no-underline border-b border-slate-100 last:border-0 ${
                pathname === to ? 'text-orange-600 font-semibold' : 'text-slate-600'
              }`}>
              {icon} {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
