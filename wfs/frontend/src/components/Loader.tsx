interface LoaderProps {
  text?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function Loader({ text = 'Loading data…', size = 'md' }: LoaderProps) {
  const sz = { sm: 24, md: 40, lg: 56 }[size]
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <svg width={sz} height={sz} viewBox="0 0 40 40" fill="none"
        style={{ animation: 'spin 1s linear infinite' }}>
        <circle cx="20" cy="20" r="16" stroke="#1f2937" strokeWidth="4" />
        <path d="M20 4a16 16 0 0 1 16 16" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </svg>
      <p className="text-muted text-sm">{text}</p>
    </div>
  )
}
