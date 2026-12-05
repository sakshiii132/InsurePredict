
import {
  ChartNoAxesCombined,
  Target,
  TrendingDown,
  Activity,
  Info,
} from 'lucide-react'

const metrics = [
  {
    title: 'R² Score',
    value: '0.9224',
    percentage: '92.24%',
    description: 'Variance explained by the model',
    icon: Target,
  },
  {
    title: 'Mean Absolute Error',
    value: '1,996.04',
    description: 'Average absolute prediction error (USD)',
    icon: Activity,
  },
  {
    title: 'Root Mean Squared Error',
    value: '3,344.30',
    description: 'Penalizes larger prediction errors (USD)',
    icon: TrendingDown,
  },
]

export default function ModelPerformance() {
  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Model Performance
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Evaluation metrics for your trained medical insurance prediction model.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
            <ChartNoAxesCombined size={23} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Tuned Lasso Regression</h3>
            <p className="text-xs text-slate-500">
              Selected machine learning model
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {metrics.map((metric) => {
            const Icon = metric.icon

            return (
              <div
                key={metric.title}
                className="rounded-xl border border-slate-200 p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {metric.title}
                  </p>
                  <Icon size={20} className="text-blue-600" />
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {metric.value}
                </h3>

                {metric.percentage && (
                  <p className="mt-1 text-sm font-medium text-emerald-600">
                    {metric.percentage}
                  </p>
                )}

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  {metric.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-6">
        <div className="flex items-start gap-3">
          <Info size={21} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <h3 className="font-semibold text-blue-900">
              Understanding the metrics
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-blue-800">
              <li>
                <strong>R²:</strong> Measures how much variation in insurance
                charges is explained by the model. Higher is generally better.
              </li>
              <li>
                <strong>MAE:</strong> Measures the average absolute difference
                between actual and predicted charges.
              </li>
              <li>
                <strong>RMSE:</strong> Measures prediction error while giving
                larger errors more weight.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold text-slate-900">Model Configuration</h3>

        <div className="mt-5 divide-y divide-slate-100">
          <div className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-slate-500">Algorithm</span>
            <span className="font-medium text-slate-800">Lasso Regression</span>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-slate-500">Model type</span>
            <span className="font-medium text-slate-800">Regression</span>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-slate-500">Target variable</span>
            <span className="font-medium text-slate-800">Insurance Charges</span>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-slate-500">Prediction currency</span>
            <span className="font-medium text-slate-800">USD</span>
          </div>
        </div>
      </div>
    </div>
  )
}
