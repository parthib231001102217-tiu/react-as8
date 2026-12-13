import { useState } from 'react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories.js'

const today = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0])
  const [date, setDate] = useState(today)
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleTypeChange = (event) => {
    const nextType = event.target.value
    setType(nextType)
    setCategory((nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES)[0])
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const numericAmount = Number(amount)
    if (!title.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0 || !date) return

    onAdd({
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    })
    setTitle('')
    setAmount('')
    setDate(today())
  }

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">KEEP IT UP TO DATE</p>
          <h2>Add a transaction</h2>
        </div>
        <span className="form-heading-icon" aria-hidden="true">＋</span>
      </div>
      <form className="transaction-form" onSubmit={handleSubmit}>
        <fieldset className="type-toggle">
          <legend>Transaction type</legend>
          <label className={type === 'expense' ? 'type-option active expense-option' : 'type-option'}>
            <input type="radio" name="type" value="expense" checked={type === 'expense'} onChange={handleTypeChange} />
            <span aria-hidden="true">↘</span> Expense
          </label>
          <label className={type === 'income' ? 'type-option active income-option' : 'type-option'}>
            <input type="radio" name="type" value="income" checked={type === 'income'} onChange={handleTypeChange} />
            <span aria-hidden="true">↗</span> Income
          </label>
        </fieldset>

        <label className="field-label" htmlFor="transaction-title">Title</label>
        <input
          id="transaction-title"
          className="text-input"
          type="text"
          placeholder="e.g. Weekly groceries"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          maxLength={100}
        />

        <div className="form-two-col">
          <div className="field-group">
            <label className="field-label" htmlFor="transaction-amount">Amount</label>
            <div className="amount-input-wrap">
              <span aria-hidden="true">₹</span>
              <input
                id="transaction-amount"
                className="text-input"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                required
              />
            </div>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="transaction-category">Category</label>
            <select id="transaction-category" className="text-input" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
        </div>

        <label className="field-label" htmlFor="transaction-date">Date</label>
        <input
          id="transaction-date"
          className="text-input"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
        <button className="submit-button" type="submit"><span aria-hidden="true">＋</span> Add transaction</button>
      </form>
    </section>
  )
}

export default TransactionForm
