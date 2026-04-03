import { formatCurrency, getMonthLabel } from '../../utils/finance'

export function InsightsSection({ insights }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Insights</h3>
        <span className="text-sm text-slate-500 dark:text-slate-400">A quick read on the data</span>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Top spending category
          </h4>
          {insights.highestCategory ? (
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {insights.highestCategory.category} at{' '}
              {formatCurrency(insights.highestCategory.value)}.
            </p>
          ) : (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">No expense data available.</p>
          )}
        </article>

        <article className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Monthly comparison
          </h4>
          {insights.monthlyComparison.currentMonth ? (
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {getMonthLabel(insights.monthlyComparison.currentMonth)} expenses are{' '}
              {formatCurrency(insights.monthlyComparison.currentValue)} ({' '}
              {insights.monthlyComparison.delta >= 0 ? 'up' : 'down'}{' '}
              {formatCurrency(Math.abs(insights.monthlyComparison.delta))} vs last month).
            </p>
          ) : (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Not enough monthly data.</p>
          )}
        </article>

        <article className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Largest transaction
          </h4>
          {insights.largestTransaction ? (
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {formatCurrency(insights.largestTransaction.amount)} in{' '}
              {insights.largestTransaction.category} on {insights.largestTransaction.date}.
            </p>
          ) : (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">No transactions yet.</p>
          )}
        </article>
      </div>
    </section>
  )
}