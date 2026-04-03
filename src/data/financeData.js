export const STORAGE_KEY = 'finance-dashboard-transactions-v1'

export const starterTransactions = [
  {
    id: 't1',
    date: '2026-03-29',
    amount: 4200,
    category: 'Salary',
    type: 'income',
    note: 'Monthly salary',
  },
  {
    id: 't2',
    date: '2026-03-27',
    amount: 185,
    category: 'Groceries',
    type: 'expense',
    note: 'Weekly grocery run',
  },
  {
    id: 't3',
    date: '2026-03-22',
    amount: 72,
    category: 'Transport',
    type: 'expense',
    note: 'Fuel refill',
  },
  {
    id: 't4',
    date: '2026-03-18',
    amount: 640,
    category: 'Freelance',
    type: 'income',
    note: 'Landing page project',
  },
  {
    id: 't5',
    date: '2026-03-15',
    amount: 95,
    category: 'Entertainment',
    type: 'expense',
    note: 'Movie night',
  },
  {
    id: 't6',
    date: '2026-03-11',
    amount: 1200,
    category: 'Rent',
    type: 'expense',
    note: 'Apartment rent',
  },
  {
    id: 't7',
    date: '2026-02-28',
    amount: 4250,
    category: 'Salary',
    type: 'income',
    note: 'Monthly salary',
  },
  {
    id: 't8',
    date: '2026-02-20',
    amount: 410,
    category: 'Utilities',
    type: 'expense',
    note: 'Electricity and internet',
  },
  {
    id: 't9',
    date: '2026-02-15',
    amount: 350,
    category: 'Healthcare',
    type: 'expense',
    note: 'Annual checkup',
  },
  {
    id: 't10',
    date: '2026-01-31',
    amount: 4200,
    category: 'Salary',
    type: 'income',
    note: 'Monthly salary',
  },
]

export const defaultFilters = {
  type: 'all',
  category: 'all',
  search: '',
}

export const defaultSort = {
  by: 'date',
  direction: 'desc',
}