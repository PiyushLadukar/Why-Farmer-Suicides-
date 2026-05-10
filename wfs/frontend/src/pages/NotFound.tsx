import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center">
      <div className="text-6xl mb-4">🌾</div>
      <h1 className="text-slate-900 text-3xl font-extrabold mb-2">404 — Page Not Found</h1>
      <p className="text-slate-400 text-sm mb-8 max-w-sm">The page you're looking for doesn't exist.</p>
      <div className="flex gap-3">
        <Link to="/" className="btn-primary">← Home</Link>
        <Link to="/dashboard" className="btn-outline">Dashboard</Link>
      </div>
    </div>
  )
}
