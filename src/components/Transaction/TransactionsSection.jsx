import { formatCurrency } from '../../utils/finance'

export function TransactionsSection({
  categories,
  displayedTransactions,
  filters,
  onFilterChange,
  onResetFilters,
  onSortChange,
  role,
  sort,
  onEditTransaction,
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Transactions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review, filter, and sort the latest activity.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {displayedTransactions.length} records
        </p>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-4">
        <input
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          type="search"
          value={filters.search}
          onChange={(event) => onFilterChange({ search: event.target.value })}
          placeholder="Search note, date, category, or amount"
        />

        <select
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          value={filters.type}
          onChange={(event) => onFilterChange({ type: event.target.value })}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          value={filters.category}
          onChange={(event) => onFilterChange({ category: event.target.value })}
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          value={`${sort.by}-${sort.direction}`}
          onChange={(event) => {
            const [by, direction] = event.target.value.split('-')
            onSortChange({ by, direction })
          }}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount high to low</option>
          <option value="amount-asc">Amount low to high</option>
        </select>
      </div>

      {displayedTransactions.length === 0 ? (
        <div className="mt-5 flex flex-col items-start gap-3 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">No transactions match your filters.</p>
          <button
            type="button"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            onClick={onResetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:divide-slate-800 dark:bg-slate-950">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Note</th>
                  {role === 'admin' ? <th className="px-4 py-3 font-semibold">Action</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {displayedTransactions.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50/70 dark:hover:bg-slate-900/60">
                    <td className="px-4 py-4 font-medium text-slate-700 dark:text-slate-200">{item.date}</td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{item.category}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
                          item.type === 'income'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300'
                            : 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300'
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-slate-900 dark:text-white">
                      {formatCurrency(item.amount)}
                    </td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">
                      {item.note || '-'}
                    </td>
                    {role === 'admin' ? (
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
                          onClick={() => onEditTransaction(item.id)}
                        >
                          Edit
                        </button>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}