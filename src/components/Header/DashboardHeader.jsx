export function DashboardHeader({
  role,
  onRoleChange,
  onAddTransaction,
  isDarkMode,
  onThemeToggle,
}) {
  return (
    <header className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-400">
            Finance Dashboard
          </p>
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Personal money
            </h1>
            {/* <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Track balances, transactions, and spending patterns with a role-aware interface.
            </p> */}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <span>Role</span>
            <select
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900"
              value={role}
              onChange={onRoleChange}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            type="button"
            role="switch"
            aria-checked={isDarkMode}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onThemeToggle}
            className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:bg-slate-700"
          >
            <span className="pl-2">{isDarkMode ? 'Dark' : 'Light'}</span>
            <span
              className={`relative inline-flex h-7 w-14 items-center rounded-full p-1 transition-colors duration-300 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-slate-800 to-slate-700'
                  : 'bg-gradient-to-r from-amber-200 to-orange-200'
              }`}
            >
              <span
                className={`absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] transition-opacity ${
                  isDarkMode ? 'opacity-0' : 'opacity-100'
                }`}
                aria-hidden="true"
              >
                ☀
              </span>
              <span
                className={`absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-slate-100 transition-opacity ${
                  isDarkMode ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              >
                ☾
              </span>
              <span
                className={`h-5 w-5 rounded-full bg-white shadow-md ring-1 ring-black/5 transition-transform duration-300 dark:bg-slate-100 ${
                  isDarkMode ? 'translate-x-7' : 'translate-x-0'
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {role === 'admin' ? (
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-600"
              onClick={onAddTransaction}
            >
              Add Transaction
            </button>
          ) : (
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Viewer mode: read only
            </span>
          )}
        </div>
      </div>
    </header>
  )
}