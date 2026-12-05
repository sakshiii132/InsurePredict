import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import {
  Calculator,
  History,
  Users,
  DollarSign,
  Clock,
  ArrowRight,
  Activity,
  AlertCircle,
  RefreshCw,
  ChartNoAxesCombined,
  Inbox,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
const ACTIVITY_DAYS = 14

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
  }).format(Number(amount) || 0)
}

function formatDate(date) {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatDateTime(date) {
  if (!date) return '—'
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function dayKey(date) {
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

function sortKey(record) {
  const time = record.created_at ? new Date(record.created_at).getTime() : NaN
  return Number.isNaN(time) ? Number(record.prediction_id) || 0 : time
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-navy-900">{point.fullLabel}</p>
      <p className="mt-0.5 text-slate-500">
        {point.count} {point.count === 1 ? 'prediction' : 'predictions'}
      </p>
    </div>
  )
}

function StatCard({ title, value, description, icon: Icon, loading }) {
  return (
    <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-md bg-royal-50 p-2 text-royal-600">
          <Icon size={18} />
        </div>
      </div>

      {loading ? (
        <div className="mt-5 h-8 w-28 animate-pulse rounded bg-slate-100" />
      ) : (
        <p className="mt-4 truncate text-2xl font-semibold tracking-tight text-navy-900">
          {value}
        </p>
      )}

      <p className="mt-1 truncate text-xs text-slate-500">{description}</p>
    </div>
  )
}

export default function Dashboard() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchPredictions = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/predictions`)

      if (!response.ok) {
        throw new Error('Unable to retrieve prediction data.')
      }

      const data = await response.json()
      setRecords(data.predictions || [])
    } catch (err) {
      setError(err.message || 'Could not connect to the backend.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPredictions()
  }, [fetchPredictions])

  // Everything below is derived from the real records returned by the API
  const stats = useMemo(() => {
    const total = records.length

    const average = total
      ? records.reduce((sum, r) => sum + Number(r.predicted_charges || 0), 0) /
        total
      : 0

    // The API stores no customer ID, so "unique" means a distinct combination
    // of age, gender, BMI, children, smoker status and region.
    const uniqueProfiles = new Set(
      records.map((r) =>
        [r.age, r.sex, r.bmi, r.children, r.smoker, r.region].join('|')
      )
    ).size

    const sorted = [...records].sort((a, b) => sortKey(b) - sortKey(a))

    return {
      total,
      average,
      uniqueProfiles,
      latest: sorted[0] || null,
      recent: sorted.slice(0, 5),
    }
  }, [records])

  const activity = useMemo(() => {
    const counts = {}
    records.forEach((r) => {
      if (r.created_at) {
        const key = dayKey(r.created_at)
        counts[key] = (counts[key] || 0) + 1
      }
    })

    const days = []
    const today = new Date()

    for (let i = ACTIVITY_DAYS - 1; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i)
      days.push({
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullLabel: d.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        count: counts[dayKey(d)] || 0,
      })
    }

    return {
      days,
      inWindow: days.reduce((sum, d) => sum + d.count, 0),
    }
  }, [records])

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {today}
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl">
            Welcome to InsurePredict
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor prediction activity and track insurance charge estimates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={fetchPredictions}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <Link
            to="/predict"
            className="flex items-center gap-2 rounded-lg bg-royal-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-royal-700"
          >
            <Calculator size={15} />
            New Prediction
          </Link>
        </div>
      </div>

      {error && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span className="min-w-0 flex-1">
            {error} Make sure the FastAPI backend is running.
          </span>
          <button
            type="button"
            onClick={fetchPredictions}
            className="rounded-md border border-red-200 bg-white px-3 py-1 text-xs font-medium hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Predictions"
          value={stats.total.toLocaleString('en-US')}
          description="Saved prediction records"
          icon={Calculator}
          loading={loading}
        />
        <StatCard
          title="Average Predicted Charges"
          value={formatCurrency(stats.average)}
          description="Mean of all predictions"
          icon={DollarSign}
          loading={loading}
        />
        <StatCard
          title="Unique Customers"
          value={stats.uniqueProfiles.toLocaleString('en-US')}
          description="Distinct customer profiles"
          icon={Users}
          loading={loading}
        />
        <StatCard
          title="Latest Prediction"
          value={
            stats.latest
              ? formatCurrency(stats.latest.predicted_charges, stats.latest.currency)
              : '—'
          }
          description={
            stats.latest
              ? `#${stats.latest.prediction_id} · ${formatDateTime(stats.latest.created_at)}`
              : 'No predictions yet'
          }
          icon={Clock}
          loading={loading}
        />
      </div>

      {/* Chart + side panels */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-royal-600" />
              <h3 className="font-semibold text-navy-900">Prediction Activity</h3>
            </div>
            <p className="text-xs text-slate-500">
              Last {ACTIVITY_DAYS} days
              {!loading && !error && ` · ${activity.inWindow} total`}
            </p>
          </div>

          <div className="mt-5 h-64 w-full min-w-0">
            {loading ? (
              <div className="h-full w-full animate-pulse rounded-lg bg-slate-50" />
            ) : stats.total === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <Inbox size={34} className="text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  No prediction activity yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Generate a prediction and it will appear here.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={activity.days}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    interval="preserveStartEnd"
                    minTickGap={16}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                  />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: '#eef3ff' }} />
                  <Bar dataKey="count" fill="#2358d6" radius={[3, 3, 0, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        <div className="min-w-0 space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="font-semibold text-navy-900">Quick Actions</h3>

            <div className="mt-4 space-y-2.5">
              <Link
                to="/predict"
                className="flex items-center justify-between rounded-lg bg-royal-600 px-4 py-3 text-white transition-colors hover:bg-royal-700"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Calculator size={18} />
                  New Prediction
                </span>
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/history"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-slate-700 transition-colors hover:bg-slate-50"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <History size={18} />
                  View History
                </span>
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/model-performance"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-slate-700 transition-colors hover:bg-slate-50"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <ChartNoAxesCombined size={18} />
                  Model Performance
                </span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="font-semibold text-navy-900">Model Summary</h3>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Algorithm</dt>
                <dd className="font-medium text-navy-900">Tuned Lasso</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">R² Score</dt>
                <dd className="font-medium text-emerald-600">0.9224</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">MAE</dt>
                <dd className="font-medium text-navy-900">1,996.04</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">RMSE</dt>
                <dd className="font-medium text-navy-900">3,344.30</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      {/* Recent predictions */}
      <section className="min-w-0 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-semibold text-navy-900">Recent Predictions</h3>
            <p className="text-xs text-slate-500">Latest records from the database</p>
          </div>
          <Link
            to="/history"
            className="flex items-center gap-1.5 text-sm font-medium text-royal-600 hover:text-royal-700"
          >
            View all
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 sm:px-6">ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">BMI</th>
                <th className="px-4 py-3">Children</th>
                <th className="px-4 py-3">Smoker</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3 text-right">Predicted Charges</th>
                <th className="px-5 py-3 sm:px-6">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                [0, 1, 2].map((row) => (
                  <tr key={row}>
                    <td colSpan="8" className="px-6 py-4">
                      <div className="h-5 animate-pulse rounded bg-slate-100" />
                    </td>
                  </tr>
                ))
              ) : stats.recent.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <Inbox size={30} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No predictions found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Run your first prediction to see it listed here.
                    </p>
                  </td>
                </tr>
              ) : (
                stats.recent.map((record) => (
                  <tr
                    key={record.prediction_id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="px-5 py-3.5 font-medium text-navy-900 sm:px-6">
                      #{record.prediction_id}
                    </td>
                    <td className="px-4 py-3.5 capitalize text-slate-700">
                      {record.age} yrs · {record.sex}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{record.bmi}</td>
                    <td className="px-4 py-3.5 text-slate-700">{record.children}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          String(record.smoker).toLowerCase() === 'yes'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String(record.smoker).toLowerCase() === 'yes'
                          ? 'Smoker'
                          : 'Non-smoker'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 capitalize text-slate-700">
                      {record.region}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-navy-900">
                      {formatCurrency(record.predicted_charges, record.currency)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-500 sm:px-6">
                      {formatDate(record.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}