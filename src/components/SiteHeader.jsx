
import { Link } from 'react-router'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M5 22L24 7L43 22V42H29V29H19V42H5V22Z"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="brand-text">
            <strong>BUDKONTRAKT</strong>
            <small>БУДІВНИЦТВО ТА РЕМОНТ</small>
          </span>
        </Link>

        <div className="header-contact">
          <span className="header-contact-dot" />
          <span className="header-contact-label">
            Надійність • Якість • Професіоналізм
          </span>
        </div>
      </div>
    </header>
  )
}
