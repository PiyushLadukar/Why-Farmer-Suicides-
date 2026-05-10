import type { District } from '@/data/districts'

/** Download districts as CSV file */
export const exportCSV = (data: District[], filename = 'Why-Farmers-Sucides-?_data.csv') => {
  const cols: (keyof District)[] = [
    'district', 'suicides', 'risk_score', 'rainfall_mm',
    'debt_avg_inr', 'crop_failure_pct', 'irrigation_pct', 'income_avg'
  ]
  const header = cols.join(',')
  const rows = data.map(d => cols.map(c => d[c]).join(','))
  const csv = [header, ...rows].join('\n')
  triggerDownload(new Blob([csv], { type: 'text/csv' }), filename)
}

/** Download districts as JSON file */
export const exportJSON = (data: District[], filename = 'Why-Farmers-Sucides-?_data.json') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  triggerDownload(blob, filename)
}

const triggerDownload = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
