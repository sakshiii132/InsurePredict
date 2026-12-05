import { useState } from 'react'
import { Calculator, User, Activity, RotateCcw } from 'lucide-react'

const initialForm = {
  age: '',
  sex: 'male',
  bmi: '',
  children: '0',
  smoker: 'no',
  region: 'northeast',
}

const API_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function Predict() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          bmi: Number(form.bmi),
          children: Number(form.children),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Please check your input and try again.'
        )
      }

      setResult(data)
    } catch (err) {
      setError(err.message || 'Unable to connect to the prediction server.')
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setForm(initialForm)
    setResult(null)
    setError('')
  }

  const inputClass =
    'mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Insurance Charges Prediction
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Enter customer information to estimate annual medical insurance charges.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
            <User size={22} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Customer Details</h3>
            <p className="text-xs text-slate-500">
              Provide accurate customer information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700">Age</label>
            <input
              className={inputClass}
              type="number"
              name="age"
              min="18"
              max="100"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter age (18â€“100)"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Gender</label>
            <select
              className={inputClass}
              name="sex"
              value={form.sex}
              onChange={handleChange}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">BMI</label>
            <input
              className={inputClass}
              type="number"
              name="bmi"
              min="0.1"
              max="70"
              step="0.1"
              value={form.bmi}
              onChange={handleChange}
              placeholder="Enter BMI"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Children</label>
            <select
              className={inputClass}
              name="children"
              value={form.children}
              onChange={handleChange}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                <option key={number} value={number}>
                  {number}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Smoking Status
            </label>
            <select
              className={inputClass}
              name="smoker"
              value={form.smoker}
              onChange={handleChange}
            >
              <option value="no">Non-smoker</option>
              <option value="yes">Smoker</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Region</label>
            <select
              className={inputClass}
              name="region"
              value={form.region}
              onChange={handleChange}
            >
              <option value="northeast">Northeast</option>
              <option value="northwest">Northwest</option>
              <option value="southeast">Southeast</option>
              <option value="southwest">Southwest</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Calculator size={18} />
            {loading ? 'Predicting...' : 'Predict Charges'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={17} />
            Reset
          </button>
        </div>
      </form>

      {result && (
        <div className="rounded-xl border border-emerald-200 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
              <Activity size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                Prediction Generated
              </h3>
              <p className="text-xs text-slate-500">{result.message}</p>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Estimated Annual Charges
          </p>
          <h2 className="mt-1 text-4xl font-bold text-emerald-700">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: result.currency || 'USD',
            }).format(result.predicted_charges)}
          </h2>

          <p className="mt-4 text-xs text-slate-500">
            This is a machine-learning estimate, not an actual insurance quote.
          </p>
        </div>
      )}
    </div>
  )
}
