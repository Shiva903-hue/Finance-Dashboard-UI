export function BalanceTrendChart({ trendSeries }) {
  const chartWidth = 520
  const chartHeight = 220
  const padding = 18

  const points = (() => {
    if (trendSeries.length === 0) {
      return []
    }

    const values = trendSeries.map((item) => item.value)
    const min = Math.min(...values)
    const max = Math.max(...values)

    return trendSeries.map((item, index) => {
      const x =
        padding +
        (index / Math.max(trendSeries.length - 1, 1)) * (chartWidth - padding * 2)
      const normalized = max === min ? 0.5 : (item.value - min) / (max - min)
      const y = padding + (1 - normalized) * (chartHeight - padding * 2)

      return {
        ...item,
        x,
        y,
      }
    })
  })()

  const trendPath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Balance trend</h3>
        <span className="text-sm text-slate-500 dark:text-slate-400">Monthly net movement</span>
      </div>
      {trendSeries.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          No data for trend chart.
        </p>
      ) : (
        <>
          <svg
            className="mt-5 h-56 w-full"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            preserveAspectRatio="none"
            role="img"
            aria-label="Monthly balance trend"
          >
            <defs>
              <linearGradient id="trendGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((tick) => (
              <line
                key={tick}
                x1={padding}
                x2={chartWidth - padding}
                y1={padding + tick * (chartHeight - padding * 2)}
                y2={padding + tick * (chartHeight - padding * 2)}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeDasharray="6 6"
              />
            ))}
            <path d={trendPath} fill="none" stroke="url(#trendGradient)" strokeWidth="3" />
            {points.map((point) => (
              <circle
                key={point.month}
                cx={point.x}
                cy={point.y}
                r="4.5"
                className="fill-white stroke-emerald-500 dark:fill-slate-900"
                strokeWidth="2"
              />
            ))}
          </svg>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            {trendSeries.map((point) => (
              <span
                key={point.month}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-700 dark:bg-slate-800"
              >
                {point.label}
              </span>
            ))}
          </div>
        </>
      )}
    </article>
  )
}