import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Plus } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
const HEALTH_CHECK_INTERVAL = 30000

const pageTitles = {
  '/': 'Dashboard',
  '/predict': 'Predict Insurance Charges',
  '/history': 'Prediction History',
  '/model-performance': 'Model Performance',
}

const statusStyles = {
  checking: {
    wrapper: 'bg-slate-100 text-slate-600',
    dot: 'bg-slate-400',
    label: 'Checkingâ€¦',
  },
  online: {
    wrapper: 'bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
    label: 'API online',
  },
  offline: {
    wrapper: 'bg-red-50 text-red-700',
    dot: 'bg-red-500',
    label: 'API offline',
  },
}

export default function Header({ onMenuClick = () => {} }) {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'Insurance Prediction'
  const [status, setStatus] = useState('checking')

  // Uses the existing GET /health endpoint to show the real backend status
  useEffect(() => {
    let cancelled = false

    async function checkHealth() {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 5000)

      try {
        const response = await fetch(`${API_URL}/health`, {
          signal: controller.signal,
        })
        if (!cancelled) setStatus(response.ok ? 'online' : 'offline')
      } catch {
        if (!cancelled) setStatus('offline')
      } finally {
        clearTimeout(timeout)
      }
    }

    checkHealth()
    const interval = setInterval(checkHealth, HEALTH_CHECK_INTERVAL)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  const current = statusStyles[status]

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="-ml-1 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-navy-900 sm:text-lg">
            {title}
          </h2>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            Medical Insurance Charges Prediction System
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${current.wrapper}`}
          role="status"
        >
          <span className={`h-2 w-2 rounded-full ${current.dot}`} />
          <span className="hidden sm:inline">{current.label}</span>
        </div>

        <Link
          to="/predict"
          className="hidden items-center gap-1.5 rounded-lg bg-royal-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-royal-700 md:flex"
        >
          <Plus size={16} />
          New Prediction
        </Link>
      </div>
    </header>
  )
}
