import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FiGithub } from 'react-icons/fi'
import { FaLinkedinIn } from 'react-icons/fa'

function SocialBtn({
  href,
  icon,
  label,
  bg,
}: {
  href: string
  icon: React.ReactNode
  label: string
  bg: string
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300"
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${bg}, #111827)`
          : '#0f172a',
        transform: hovered
          ? 'translateY(-4px) scale(1.03)'
          : 'translateY(0px)',
        boxShadow: hovered
          ? `0 15px 35px ${bg}60`
          : '0 4px 12px rgba(0,0,0,0.25)',
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/10 transition-all duration-300" />

      <span className="relative z-10 text-lg flex items-center">{icon}</span>
      <span className="relative z-10 text-white">{label}</span>
    </a>
  )
}

export default function FooterCredit() {
  const location = useLocation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Show only on homepage
  if (location.pathname !== '/') return null

  return (
    <div className="relative max-w-5xl mx-auto px-4 py-20 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-10 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-violet-500/20 blur-3xl rounded-full animate-pulse" />

      {/* Main Card */}
      <div
        className={`relative overflow-hidden rounded-[32px] border border-white/10 backdrop-blur-2xl bg-white/5 transition-all duration-1000 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{
          boxShadow: '0 0 80px rgba(139,92,246,0.15), 0 0 120px rgba(249,115,22,0.1)',
        }}
      >

        {/* Top Gradient */}
        <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-red-500 to-violet-500 animate-pulse" />

        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 p-8 sm:p-12">

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row items-center gap-8">

            {/* Avatar */}
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full blur-2xl bg-gradient-to-r from-orange-500 to-violet-600 opacity-60 animate-pulse scale-110" />

              {/* Avatar Ring */}
              <div className="relative p-[3px] rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-violet-600">
                <img
                  src="https://github.com/PiyushLadukar.png"
                  alt="Piyush"
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#0f172a]"
                />
              </div>

              {/* Online Dot */}
              <div className="absolute bottom-3 right-2 w-6 h-6 rounded-full bg-green-400 border-4 border-[#0f172a] animate-pulse" />
            </div>

            {/* Text */}
            <div className="flex-1 text-center lg:text-left">

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-3 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest uppercase">
                  Designed & Built By
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black text-black mb-3 tracking-tight">
                Piyush Ladukar
              </h2>

              <p className="text-slate-300 text-sm sm:text-base mb-5 leading-relaxed max-w-2xl">
                Full Stack Developer · AI Engineer · Civic-Tech Builder · Data Scientist
              </p>

              <p className="text-slate-400 leading-relaxed text-sm sm:text-base max-w-3xl">
                Built <span className="text-orange-400 font-bold">Why Farmer Suicides?</span>{' '}
                to transform raw government datasets into meaningful insights
                using AI, visualization, and storytelling.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
                <SocialBtn
                  href="https://github.com/PiyushLadukar"
                  label="GitHub"
                  bg="#bdbfc2"
                  icon={<FiGithub size={18} />}
                />
                <SocialBtn
                  href="https://www.linkedin.com/in/piyush-ladukar"
                  label="LinkedIn"
                  bg="#0A66C2"
                  icon={<FaLinkedinIn size={18} />}
                />
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs text-center sm:text-right">
              NCRB · NABARD · IMD · Maharashtra Govt Data · 2014–2023
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}