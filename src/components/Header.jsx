import { exportToCSV } from '../utils/exportCsv.js'

function Header({ transactions }) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Quinflo home">
        <span className="brand-mark" aria-hidden="true">$</span>
        <span>quinflo<span className="brand-period">.</span></span>
      </a>
      <div className="topbar-actions">
        <span className="private-note"><span className="lock-icon" aria-hidden="true">⌑</span> Private &amp; local</span>
        <button className="export-button" type="button" onClick={() => exportToCSV(transactions)}>
          <span aria-hidden="true">↧</span> Export CSV
        </button>
      </div>
    </header>
  )
}

export default Header
