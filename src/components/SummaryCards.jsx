import { formatCurrency } from '../utils/formatters.js'

function SummaryCards({ income, expenses }) {
  const cards = [
    { label: 'Total income', amount: income, tone: 'income', icon: '↗', note: 'Money in' },
    { label: 'Total expenses', amount: expenses, tone: 'expense', icon: '↘', note: 'Money out' },
    { label: 'Net balance', amount: income - expenses, tone: 'balance', icon: '＝', note: 'Income minus expenses' },
  ]

  return (
    <section className="summary-grid" aria-label="Financial summary">
      {cards.map((card) => (
        <article className={`summary-card ${card.tone}`} key={card.label}>
          <div className="summary-card-top">
            <span className="summary-icon" aria-hidden="true">{card.icon}</span>
            <span className="summary-note">{card.note}</span>
          </div>
          <p className="summary-label">{card.label}</p>
          <p className="summary-amount">{formatCurrency(card.amount)}</p>
        </article>
      ))}
    </section>
  )
}

export default SummaryCards
