import { formatCurrency } from '../../utils/finance'

export function SpendingBreakdown({ categoryBreakdown }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Spending breakdown</h3>
        <span className="text-sm text-slate-500 dark:text-slate-400">Expense mix by category</span>
      </div>
      {categoryBreakdown.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          No expense categories yet.
        </p>
      ) : (
        <ul className="mt-5 space-y-4">
          {categoryBreakdown.map((item) => (
            <li
              key={item.category}
              className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70"
            >
              <div className="flex items-center justify-between gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>{item.category}</span>
                <span>{formatCurrency(item.value)}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500"
                  style={{ width: `${Math.max(item.share, 4)}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {item.share.toFixed(0)}% of total expenses
              </p>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}