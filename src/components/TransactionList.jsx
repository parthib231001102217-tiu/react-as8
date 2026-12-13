import { formatCurrency, formatDate } from '../utils/formatters.js'

function TransactionList({ transactions, onDelete }) {
  if (!transactions.length) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h3>No transactions found</h3>
        <p>Try adjusting your filters or add your first transaction.</p>
      </div>
    )
  }

  return (
    <div className="table-scroll">
      <table className="transaction-table">
        <thead>
          <tr><th scope="col">Date</th><th scope="col">Description</th><th scope="col">Category</th><th scope="col">Amount</th><th scope="col"><span className="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td data-label="Date" className="date-cell">{formatDate(transaction.date)}</td>
              <td data-label="Description" className="title-cell">{transaction.title}</td>
              <td data-label="Category"><span className={`category-badge badge-${transaction.category.toLowerCase()}`}>{transaction.category}</span></td>
              <td data-label="Amount" className={`amount-cell ${transaction.type}`}>
                {transaction.type === 'income' ? '+' : '−'}{formatCurrency(transaction.amount)}
              </td>
              <td className="action-cell">
                <button className="delete-button" type="button" onClick={() => onDelete(transaction.id)} aria-label={`Delete ${transaction.title}`}>×</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TransactionList
