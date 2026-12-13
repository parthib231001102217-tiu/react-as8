function escapeCsv(value) {
  const text = String(value ?? '')
  return `"${text.replaceAll('"', '""')}"`
}

export function exportToCSV(transactions) {
  const columns = ['ID', 'Title', 'Amount', 'Type', 'Category', 'Date']
  const rows = transactions.map((transaction) => [
    transaction.id,
    transaction.title,
    transaction.amount,
    transaction.type,
    transaction.category,
    transaction.date,
  ])
  const csv = [columns, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n')
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'transactions_export.csv'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}
