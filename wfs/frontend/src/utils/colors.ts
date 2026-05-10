export const getRiskColor = (s: number) =>
  s >= 8 ? '#ef4444' : s >= 6.5 ? '#f97316' : s >= 5 ? '#eab308' : s >= 3 ? '#22c55e' : '#3b82f6'

export const getRiskLabel = (s: number) =>
  s >= 8 ? 'Critical' : s >= 6.5 ? 'High' : s >= 5 ? 'Moderate' : s >= 3 ? 'Low' : 'Minimal'

export const getRiskBg = (s: number) =>
  s >= 8 ? '#fef2f2' : s >= 6.5 ? '#fff7ed' : s >= 5 ? '#fefce8' : s >= 3 ? '#f0fdf4' : '#eff6ff'

export const getRiskTextClass = (s: number) =>
  s >= 8 ? 'text-red-600' : s >= 6.5 ? 'text-orange-600' : s >= 5 ? 'text-yellow-600' : s >= 3 ? 'text-green-600' : 'text-blue-600'

export const SEVERITY_COLORS: Record<string,string> = {
  critical:'#ef4444', high:'#f97316', medium:'#eab308', low:'#22c55e', minimal:'#3b82f6'
}
