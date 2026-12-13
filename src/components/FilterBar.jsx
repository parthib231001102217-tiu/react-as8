import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories.js'

function FilterBar({ search, onSearchChange, category, onCategoryChange, month, onMonthChange, allTime, onAllTimeChange }) {
  const categories = [...new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])]

  return (
    <div className="filter-bar">
      <label className="search-control">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Search transactions..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search transaction titles"
        />
      </label>
      <label className="filter-select-wrap">
        <span className="sr-only">Filter by category</span>
        <select className="filter-select" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <div className="month-filter">
        {!allTime && (
          <label className="month-input-wrap">
            <span className="sr-only">Filter by month</span>
            <input type="month" value={month} onChange={(event) => {
              if (event.target.value) onMonthChange(event.target.value)
            }} />
          </label>
        )}
        <button className={allTime ? 'all-time-button selected' : 'all-time-button'} type="button" onClick={() => onAllTimeChange(!allTime)}>
          {allTime ? 'All time ✓' : 'All time'}
        </button>
      </div>
    </div>
  )
}

export default FilterBar
