import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { formatCurrency } from '../../utils/formatters.js'

function CategoryPieChart({ data }) {
  return (
    <article className="panel chart-card">
      <div className="chart-heading">
        <div><p className="eyebrow">WHERE IT GOES</p><h3>Spending by category</h3></div>
        <span className="chart-menu" aria-hidden="true">···</span>
      </div>
      {data.length ? (
        <div className="chart-area pie-area">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius="57%" outerRadius="82%" paddingAngle={4} stroke="none">
                {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend verticalAlign="bottom" height={40} iconType="circle" iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : <div className="chart-empty">Add an expense to see your breakdown.</div>}
    </article>
  )
}

export default CategoryPieChart
