import { Link, NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { id: 'catalogue', label: 'CATALOGUE', path: '/catalogue' },
  { id: 'reviews', label: 'REVIEWS', path: '/reviews' },
  { id: 'visit', label: 'VISIT', path: '/visit' },
]

function Header() {
  return (
    <header className="sticky-top">
      <nav className="navbar navbar-dark site-navbar py-1">
        <div className="container-fluid px-3 px-lg-4 d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            <Link
              to="/"
              className="navbar-brand d-flex align-items-center py-0 me-1 me-sm-2"
            >
              <img
                src="/logo_thai.png"
                alt="Thai Royale Spa"
                className="brand-logo"
              />
            </Link>

            <ul className="navbar-nav flex-row align-items-center gap-2 gap-sm-3 mb-0">
              {NAV_ITEMS.map((item) => {
                return (
                  <li key={item.id} className="nav-item">
                    <NavLink
                      to={item.path}
                      end
                      className={({ isActive }) =>
                        `nav-link site-nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>

          <Link
            to="/book"
            className="book-link text-nowrap"
          >
            BOOK NOW!
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Header
