const NAV_ITEMS = [
  { id: 'catalogue', label: 'CATALOGUE', path: '/catalogue' },
  { id: 'visit', label: 'VISIT', path: '/visit' },
]

function Header({ currentPath, onNavigate }) {
  const handleNavClick = (event, path) => {
    event.preventDefault()
    if (onNavigate) {
      onNavigate(path)
    }
  }

  return (
    <header className="sticky-top">
      <nav className="navbar navbar-dark trs-navbar py-1">
        <div className="container-fluid px-3 px-lg-4 d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            <a
              href="/"
              className="navbar-brand d-flex align-items-center py-0 me-1 me-sm-2"
              onClick={(event) => handleNavClick(event, '/')}
            >
              <img
                src="/logo_thai.png"
                alt="Thai Royale Spa"
                className="trs-brand-logo"
              />
            </a>

            <ul className="navbar-nav flex-row align-items-center gap-2 gap-sm-3 mb-0">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path
                return (
                  <li key={item.id} className="nav-item">
                    <a
                      href={item.path}
                      className={`nav-link trs-nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleNavClick(event, item.path)}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <a
            href="/book"
            className="trs-book-link text-nowrap"
            onClick={(event) => handleNavClick(event, '/book')}
          >
            BOOK NOW!
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Header
