import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import TransactionList from './components/TransactionList.jsx'
import CategoryPieChart from './components/charts/CategoryPieChart.jsx'
import IncomeExpenseBar from './components/charts/IncomeExpenseBar.jsx'
import DailyTrendLine from './components/charts/DailyTrendLine.jsx'
import { CATEGORY_COLORS } from './constants/categories.js'
import { loadTransactions, saveTransactions } from './utils/storage.js'
import './App.css'

const currentMonth = () => {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`
}

function App() {
  const [transactions, setTransactions] = useState(loadTransactions)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [month, setMonth] = useState(currentMonth)
  const [allTime, setAllTime] = useState(false)

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  const visibleTransactions = useMemo(() => transactions.filter((transaction) => {
    const matchesSearch = transaction.title.toLowerCase().includes(search.trim().toLowerCase())
    const matchesCategory = category === 'all' || transaction.category === category
    const matchesMonth = allTime || transaction.date.startsWith(month)
    return matchesSearch && matchesCategory && matchesMonth
  }), [transactions, search, category, month, allTime])

  const summary = useMemo(() => visibleTransactions.reduce((totals, transaction) => {
    if (transaction.type === 'income') totals.income += transaction.amount
    else totals.expenses += transaction.amount
    return totals
  }, { income: 0, expenses: 0 }), [visibleTransactions])

  const expensesByCategory = useMemo(() => {
    const totals = new Map()
    visibleTransactions
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => totals.set(
        transaction.category,
        (totals.get(transaction.category) || 0) + transaction.amount,
      ))
    return Array.from(totals, ([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name],
    }))
  }, [visibleTransactions])

  const dailyExpenses = useMemo(() => {
    const totals = new Map()
    visibleTransactions
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => totals.set(
        transaction.date,
        (totals.get(transaction.date) || 0) + transaction.amount,
      ))
    return Array.from(totals, ([date, amount]) => ({ date, amount }))
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [visibleTransactions])

  const addTransaction = (transaction) => {
    setTransactions((current) => [transaction, ...current])
  }

  const deleteTransaction = (id) => {
    setTransactions((current) => current.filter((transaction) => transaction.id !== id))
  }

  return (
    <div className="app-shell">
      <Header transactions={visibleTransactions} />
      <main className="dashboard">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">YOUR MONEY, IN FOCUS</p>
            <h1>Overview</h1>
            <p className="welcome-copy">A clear picture of where your money goes.</p>
          </div>
          <div className="period-pill">
            <span className="period-dot" />
            {allTime ? 'All time' : new Date(`${month}-02T00:00:00`).toLocaleDateString('en', { month: 'long', year: 'numeric' })}
          </div>
        </div>

        <SummaryCards income={summary.income} expenses={summary.expenses} />

        <section className="dashboard-grid" aria-label="Transaction management">
          <TransactionForm onAdd={addTransaction} />
          <section className="panel transactions-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">YOUR ACTIVITY</p>
                <h2>Transactions</h2>
              </div>
              <span className="count-badge">{visibleTransactions.length} {visibleTransactions.length === 1 ? 'entry' : 'entries'}</span>
            </div>
            <FilterBar
              search={search}
              onSearchChange={setSearch}
              category={category}
              onCategoryChange={setCategory}
              month={month}
              onMonthChange={setMonth}
              allTime={allTime}
              onAllTimeChange={setAllTime}
            />
            <TransactionList transactions={visibleTransactions} onDelete={deleteTransaction} />
          </section>
        </section>

        <section className="charts-section" aria-label="Spending analytics">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE BIGGER PICTURE</p>
              <h2>Your analytics</h2>
            </div>
            <p>Insights based on your current filters</p>
          </div>
          <div className="charts-grid">
            <CategoryPieChart data={expensesByCategory} />
            <IncomeExpenseBar income={summary.income} expenses={summary.expenses} />
            <DailyTrendLine data={dailyExpenses} />
          </div>
        </section>
        <footer className="app-footer">Made for mindful spending <span>·</span> Your data stays on this device</footer>
      </main>
    </div>
  )
}

export default App
