import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCurrency, formatDate } from '../../utils/formatters.js'

function DailyTrendLine({ data }) {
  return (
    <article className="panel chart-card trend-card">
      <div className="chart-heading">
        <div><p className="eyebrow">DAY BY DAY</p><h3>Daily spending trend</h3></div>
        <span className="chart-menu" aria-hidden="true">···</span>
      </div>
      {data.length ? (
        <div className="chart-area trend-area">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 14, right: 14, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#edf0ee" strokeDasharray="3 5" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#929a97', fontSize: 10 }} tickFormatter={(value) => new Date(`${value}T00:00:00`).toLocaleDateString('en', { day: 'numeric', month: 'short' })} />
              <YAxis axisLine={false} tickLine={false} width={62} tick={{ fill: '#929a97', fontSize: 10 }} tickFormatter={(value) => value >= 1000 ? `₹${value / 1000}k` : `₹${value}`} />
              <Tooltip labelFormatter={(value) => formatDate(value)} formatter={(value) => formatCurrency(value)} />
              <Line type="monotone" dataKey="amount" name="Expenses" stroke="#698bd7" strokeWidth={2.5} dot={{ r: 3, fill: '#698bd7', strokeWidth: 0 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : <div className="chart-empty">Your daily expense trend will appear here.</div>}
    </article>
  )
}

export default DailyTrendLine
