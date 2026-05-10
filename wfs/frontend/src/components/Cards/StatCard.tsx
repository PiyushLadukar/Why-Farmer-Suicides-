import { useEffect, useRef, useState } from 'react'
interface StatCardProps {
  label: string; value: number; prefix?: string; suffix?: string; color?: string; decimals?: number
}
function useCountUp(target: number, decimals = 0) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number>(0)
  useEffect(() => {
    const dur = 1200; const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setCount(parseFloat((e * target).toFixed(decimals)))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, decimals])
  return count
}
export default function StatCard({ label, value, prefix = '', suffix = '', color = '#f97316', decimals = 0 }: StatCardProps) {
  const count = useCountUp(value, decimals)
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
      <div className="text-3xl font-extrabold leading-none mb-2" style={{ color }}>
        {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count).toLocaleString()}{suffix}
      </div>
      <div className="text-slate-500 text-xs leading-snug">{label}</div>
    </div>
  )
}
