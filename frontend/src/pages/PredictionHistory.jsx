import { useEffect, useState } from 'react'
import { History, RefreshCw, Search, AlertCircle } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function PredictionHistory() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  async function fetchHistory() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/predictions`)

      if (!response.ok) {
        throw new Error('Unable to retrieve prediction history.')
      }

      const data = await response.json()
      setRecords(data.predictions || [])
    } catch (err) {
      setError(err.message || 'Could not connect to the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const filteredRecords = records.filter((record) => {
    const query = search.toLowerCase()

    return (
      String(record.prediction_id).includes(query) ||
      String(record.sex || '').toLowerCase().includes(query) ||
      String(record.smoker || '').toLowerCase().includes(query) ||
      String(record.region || '').toLowerCase().includes(query)
    )
  })

  function formatDate(date) {
    if (!date) return '—'
    return new Date(date).toLocaleString()
  }

  function formatCurrency(amount, currency) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
    }).format(Number(amount) || 0)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Prediction History
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          View and track previously generated insurance predictions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Predictions</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {records.length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Average Predicted Charges</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {records.length
              ? formatCurrency(
                  records.reduce(
                    (sum, item) => sum + Number(item.predicted_charges || 0),
                    0
                  ) / records.length,
                  'USD'
                )
              : '$0.00'}
          </h3>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <History size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                All Predictions
              </h3>
              <p className="text-xs text-slate-500">
                Records retrieved from PostgreSQL
              </p>
            </div>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="relative mt-6 max-w-sm">
          <Search size={17} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search ID, gender, smoker or region..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="px-4 py-4">ID</th>
                <th className="px-4 py-4">Age</th>
                <th className="px-4 py-4">Gender</th>
                <th className="px-4 py-4">BMI</th>
                <th className="px-4 py-4">Children</th>
                <th className="px-4 py-4">Smoker</th>
                <th className="px-4 py-4">Region</th>
                <th className="px-4 py-4">Predicted Charges</th>
                <th className="px-4 py-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-500">
                    Loading prediction history...
                  </td>
                </tr>
              ) : filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-500">
                    No prediction records found.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr
                    key={record.prediction_id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-medium">
                      #{record.prediction_id}
                    </td>
                    <td className="px-4 py-4">{record.age}</td>
                    <td className="px-4 py-4 capitalize">{record.sex}</td>
                    <td className="px-4 py-4">{record.bmi}</td>
                    <td className="px-4 py-4">{record.children}</td>
                    <td className="px-4 py-4 capitalize">{record.smoker}</td>
                    <td className="px-4 py-4 capitalize">{record.region}</td>
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {formatCurrency(
                        record.predicted_charges,
                        record.currency
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                      {formatDate(record.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
