import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCurrency } from '../../utils/formatters.js'

function IncomeExpenseBar({ income, expenses }) {
  const data = [{ name: 'This period', income, expenses }]
  return (
    <article className="panel chart-card">
      <div className="chart-heading">
        <div><p className="eyebrow">CASH FLOW</p><h3>Income vs. expenses</h3></div>
        <span className="chart-menu" aria-hidden="true">···</span>
      </div>
      {income || expenses ? (
        <div className="chart-area bar-area">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 14, right: 12, left: 0, bottom: 0 }} barGap={18}>
              <CartesianGrid vertical={false} stroke="#edf0ee" strokeDasharray="3 5" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#929a97', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} width={62} tick={{ fill: '#929a97', fontSize: 10 }} tickFormatter={(value) => value >= 1000 ? `₹${value / 1000}k` : `₹${value}`} />
              <Tooltip formatter={(value) => formatCurrency(value)} cursor={{ fill: '#f5f7f5' }} />
              <Bar dataKey="income" name="Income" fill="#4ca982" radius={[5, 5, 0, 0]} maxBarSize={54} />
              <Bar dataKey="expenses" name="Expenses" fill="#e88a68" radius={[5, 5, 0, 0]} maxBarSize={54} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : <div className="chart-empty">Your cash flow will show up here.</div>}
    </article>
  )
}

export default IncomeExpenseBar
