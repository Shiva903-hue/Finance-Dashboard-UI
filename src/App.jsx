import { useEffect, useMemo, useReducer, useState } from 'react'

import { SummaryCards } from './components/Cards/SummaryCards'
import { DashboardHeader } from './components/Header/DashboardHeader'
import { BalanceTrendChart } from './components/Graphs/BalanceTrendChart'
import { SpendingBreakdown } from './components/Graphs/SpendingBreakdown'
import { InsightsSection } from './components/insigths/InsightsSection'
import { TransactionForm } from './components/Transaction/TransactionForm'
import { TransactionsSection } from './components/Transaction/TransactionsSection'
import {
  STORAGE_KEY,
  defaultFilters,
  defaultSort,
  starterTransactions,
} from './data/financeData'
import { getMonthKey, getMonthLabel, normalizeForSearch } from './utils/finance'

const emptyTransactionForm = {
  date: new Date().toISOString().slice(0, 10),
  amount: 0,
  category: '',
  type: 'expense',
  note: '',
}

const THEME_KEY = 'finance-dashboard-theme-v1'

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'setRole':
      return {
        ...state,
        role: action.payload,
      }
    case 'setFilters':
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      }
    case 'setSort':
      return {
        ...state,
        sort: action.payload,
      }
    case 'addTransaction':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      }
    case 'updateTransaction':
      return {
        ...state,
        transactions: state.transactions.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      }
    default:
      return state
  }
}

function getInitialState() {
  if (typeof localStorage === 'undefined') {
    return {
      role: 'viewer',
      transactions: starterTransactions,
      filters: defaultFilters,
      sort: defaultSort,
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY)

  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed.transactions)) {
        return {
          role: parsed.role === 'admin' ? 'admin' : 'viewer',
          transactions: parsed.transactions,
          filters: defaultFilters,
          sort: defaultSort,
        }
      }
    } catch {
      return {
        role: 'viewer',
        transactions: starterTransactions,
        filters: defaultFilters,
        sort: defaultSort,
      }
    }
  }

  return {
    role: 'viewer',
    transactions: starterTransactions,
    filters: defaultFilters,
    sort: defaultSort,
  }
}

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') {
    return saved
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [state, dispatch] = useReducer(dashboardReducer, undefined, getInitialState)
  const [isCreateOpen, setCreateOpen] = useState(false)
  const [editingTransactionId, setEditingTransactionId] = useState(null)
  const [theme, setTheme] = useState(getInitialTheme)

  const { role, transactions, filters, sort } = state

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    document.documentElement.classList.toggle('dark', theme === 'dark')

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_KEY, theme)
    }
  }, [theme])

  useEffect(() => {
    if (typeof localStorage === 'undefined') {
      return
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        role,
        transactions,
      }),
    )
  }, [role, transactions])

  const categories = useMemo(() => {
    const all = transactions.map((item) => item.category)
    return [...new Set(all)].sort((a, b) => a.localeCompare(b))
  }, [transactions])

  const summary = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0)
    const expenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0)

    return {
      income,
      expenses,
      balance: income - expenses,
    }
  }, [transactions])

  const trendSeries = useMemo(() => {
    const grouped = transactions.reduce((acc, item) => {
      const key = getMonthKey(item.date)
      if (!acc[key]) {
        acc[key] = 0
      }
      acc[key] += item.type === 'income' ? item.amount : -item.amount
      return acc
    }, {})

    return Object.entries(grouped)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([month, value]) => ({
        month,
        label: getMonthLabel(month),
        value,
      }))
  }, [transactions])

  const categoryBreakdown = useMemo(() => {
    const grouped = transactions
      .filter((item) => item.type === 'expense')
      .reduce((acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = 0
        }
        acc[item.category] += item.amount
        return acc
      }, {})

    const total = Object.values(grouped).reduce((sum, value) => sum + value, 0)

    return Object.entries(grouped)
      .map(([category, value]) => ({
        category,
        value,
        share: total > 0 ? (value / total) * 100 : 0,
      }))
      .sort((left, right) => right.value - left.value)
  }, [transactions])

  const filteredTransactions = useMemo(() => {
    const search = normalizeForSearch(filters.search)

    return transactions.filter((item) => {
      const matchType = filters.type === 'all' ? true : item.type === filters.type
      const matchCategory =
        filters.category === 'all' ? true : item.category === filters.category
      const matchSearch =
        search.length === 0
          ? true
          : [item.note, item.category, item.date, item.amount]
              .map(normalizeForSearch)
              .some((value) => value.includes(search))

      return matchType && matchCategory && matchSearch
    })
  }, [filters, transactions])

  const displayedTransactions = useMemo(() => {
    const clone = [...filteredTransactions]
    clone.sort((left, right) => {
      const order = sort.direction === 'asc' ? 1 : -1
      if (sort.by === 'amount') {
        return (left.amount - right.amount) * order
      }
      return left.date.localeCompare(right.date) * order
    })
    return clone
  }, [filteredTransactions, sort])

  const insights = useMemo(() => {
    const highestCategory = categoryBreakdown[0]
    const monthlyExpenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((acc, item) => {
        const key = getMonthKey(item.date)
        if (!acc[key]) {
          acc[key] = 0
        }
        acc[key] += item.amount
        return acc
      }, {})

    const months = Object.keys(monthlyExpenses).sort((a, b) => b.localeCompare(a))
    const currentMonth = months[0]
    const previousMonth = months[1]

    const currentValue = currentMonth ? monthlyExpenses[currentMonth] : 0
    const previousValue = previousMonth ? monthlyExpenses[previousMonth] : 0
    const delta = currentValue - previousValue

    const largestTransaction = [...transactions].sort((a, b) => b.amount - a.amount)[0]

    return {
      highestCategory,
      monthlyComparison: {
        currentMonth,
        previousMonth,
        currentValue,
        previousValue,
        delta,
      },
      largestTransaction,
    }
  }, [categoryBreakdown, transactions])

  const editingTransaction = useMemo(
    () => transactions.find((item) => item.id === editingTransactionId),
    [editingTransactionId, transactions],
  )

  function handleCreate(formValue) {
    dispatch({
      type: 'addTransaction',
      payload: {
        ...formValue,
        id: `t${Date.now()}`,
      },
    })
    setCreateOpen(false)
  }

  function handleEditSave(formValue) {
    dispatch({
      type: 'updateTransaction',
      payload: {
        ...formValue,
        id: editingTransactionId,
      },
    })
    setEditingTransactionId(null)
  }

  function handleRoleChange(event) {
    const nextRole = event.target.value
    dispatch({ type: 'setRole', payload: nextRole })

    if (nextRole !== 'admin') {
      setCreateOpen(false)
      setEditingTransactionId(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <DashboardHeader
          role={role}
          isDarkMode={theme === 'dark'}
          onThemeToggle={() =>
            setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
          }
          onRoleChange={handleRoleChange}
          onAddTransaction={() => {
            setEditingTransactionId(null)
            setCreateOpen(true)
          }}
        />

        <SummaryCards summary={summary} />

        <section className="grid gap-6 xl:grid-cols-2">
          <BalanceTrendChart trendSeries={trendSeries} />
          <SpendingBreakdown categoryBreakdown={categoryBreakdown} />
        </section>

        <TransactionsSection
          categories={categories}
          displayedTransactions={displayedTransactions}
          filters={filters}
          onFilterChange={(patch) => dispatch({ type: 'setFilters', payload: patch })}
          onResetFilters={() => dispatch({ type: 'setFilters', payload: defaultFilters })}
          onSortChange={(payload) => dispatch({ type: 'setSort', payload })}
          role={role}
          sort={sort}
          onEditTransaction={(id) => {
            setCreateOpen(false)
            setEditingTransactionId(id)
          }}
        />

        <InsightsSection insights={insights} />

        {role === 'admin' && isCreateOpen ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Add transaction</h3>
            <TransactionForm
              submitLabel="Save Transaction"
              categories={categories}
              initialValue={emptyTransactionForm}
              onCancel={() => setCreateOpen(false)}
              onSubmit={handleCreate}
            />
          </section>
        ) : null}

        {role === 'admin' && editingTransaction ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Edit transaction</h3>
            <TransactionForm
              submitLabel="Update Transaction"
              categories={categories}
              initialValue={editingTransaction}
              onCancel={() => setEditingTransactionId(null)}
              onSubmit={handleEditSave}
            />
          </section>
        ) : null}
      </div>
    </div>
  )
}

export default App
