import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Calculator,
  History,
  ChartNoAxesCombined,
  HeartPulse,
  ShieldCheck,
  X,
} from 'lucide-react'

const navigation = [
  {
    title: 'Overview',
    items: [{ name: 'Dashboard', path: '/', icon: LayoutDashboard }],
  },
  {
    title: 'Prediction',
    items: [
      { name: 'Predict Charges', path: '/predict', icon: Calculator },
      { name: 'Prediction History', path: '/history', icon: History },
    ],
  },
  {
    title: 'Analytics',
    items: [
      {
        name: 'Model Performance',
        path: '/model-performance',
        icon: ChartNoAxesCombined,
      },
    ],
  },
]

export default function Sidebar({ open = false, onClose = () => {} }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy-900 transition-transform duration-200 ease-out lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-royal-600 text-white">
            <HeartPulse size={20} />
          </div>
          <div className="leading-tight">
            <h1 className="text-base font-semibold tracking-tight text-white">
              InsurePredict
            </h1>
            <p className="text-[11px] text-slate-400">Insurance Intelligence</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-royal-500 bg-white/10 text-white'
                          : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
          <ShieldCheck size={19} className="shrink-0 text-emerald-400" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-200">
              ML Prediction System
            </p>
            <p className="truncate text-xs text-slate-400">Tuned Lasso Model</p>
          </div>
        </div>
      </div>
    </aside>
  )
}