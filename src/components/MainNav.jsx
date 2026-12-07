
import { NavLink, Link } from 'react-router'

export default function MainNav() {
  return (
    <nav className="main-navigation">
      <div className="navigation-inner">
        <div className="navigation-links">
          <NavLink to="/" end>
            Головна
          </NavLink>

          <NavLink to="/services">
            Наші послуги
          </NavLink>

          <NavLink to="/requests">
            Заявки
          </NavLink>
        </div>

        <Link to="/requests/new" className="navigation-action">
          Залишити заявку
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  )
}
