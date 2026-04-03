import { formatCurrency } from '../../utils/finance'

export function SummaryCards({ summary }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Balance</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {formatCurrency(summary.balance)}
        </h2>
      </article>
      <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Income</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400">
          {formatCurrency(summary.income)}
        </h2>
      </article>
      <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Expenses</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-rose-600 dark:text-rose-400">
          {formatCurrency(summary.expenses)}
        </h2>
      </article>
    </section>
  )
}