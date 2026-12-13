import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories.js'

const STORAGE_KEY = 'expense_tracker_data'
const VALID_CATEGORIES = new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])

export function loadTransactions() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []

  let transactions
  try {
    transactions = JSON.parse(stored)
  } catch (error) {
    throw new Error('Saved transactions could not be read. Clear the app data to continue.', { cause: error })
  }

  if (!Array.isArray(transactions) || transactions.some((transaction) => (
    !transaction
    || typeof transaction.id !== 'string'
    || typeof transaction.title !== 'string'
    || !Number.isFinite(transaction.amount)
    || transaction.amount <= 0
    || !['income', 'expense'].includes(transaction.type)
    || !VALID_CATEGORIES.has(transaction.category)
    || typeof transaction.date !== 'string'
    || !/^\d{4}-\d{2}-\d{2}$/.test(transaction.date)
    || Number.isNaN(new Date(`${transaction.date}T00:00:00`).getTime())
  ))) {
    throw new Error('Saved transactions are invalid. Clear the app data to continue.')
  }
  return transactions
}

export function saveTransactions(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
