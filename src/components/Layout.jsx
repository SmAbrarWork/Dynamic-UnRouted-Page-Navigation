import { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { useDynamicRoutes } from '../context/useDynamicRoutes'

function Layout() {
  const { pagesInNav, navLayout } = useDynamicRoutes()
  const [burgerOpen, setBurgerOpen] = useState(false)

  const linkClass = ({ isActive }) => (isActive ? 'link active' : 'link')

  const navLinks = (
    <>
      <NavLink to="/" className={linkClass} end onClick={() => setBurgerOpen(false)}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkClass} onClick={() => setBurgerOpen(false)}>
        About
      </NavLink>
      <NavLink to="/contact" className={linkClass} onClick={() => setBurgerOpen(false)}>
        Contact
      </NavLink>
      {pagesInNav.map((p) => (
        <NavLink
          key={p.key}
          to={p.path}
          className={linkClass}
          end={p.path !== '/'}
          onClick={() => setBurgerOpen(false)}
        >
          {p.label}
        </NavLink>
      ))}
    </>
  )

  const managePagesLink = (
    <NavLink
      to="/global-nav"
      className={({ isActive }) => `link nav-right ${isActive ? 'active' : ''}`}
      onClick={() => setBurgerOpen(false)}
    >
      Manage pages
    </NavLink>
  )

  return (
    <div className="layout">
      {navLayout === 'horizontal' ? (
        <nav className="nav nav--horizontal">
          <div className="nav-left">{navLinks}</div>
          {managePagesLink}
        </nav>
      ) : (
        <>
          <header className="nav nav--burger-header">
            <div className="nav-burger-brand">Menu</div>
            <button
              type="button"
              className="nav-burger-btn"
              onClick={() => setBurgerOpen((o) => !o)}
              aria-label={burgerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={burgerOpen}
            >
              <span className="nav-burger-icon" />
              <span className="nav-burger-icon" />
              <span className="nav-burger-icon" />
            </button>
          </header>
          <div
            className={`nav-burger-overlay ${burgerOpen ? 'nav-burger-overlay--open' : ''}`}
            onClick={() => setBurgerOpen(false)}
            aria-hidden="true"
          />
          <nav
            className={`nav nav-burger-drawer ${burgerOpen ? 'nav-burger-drawer--open' : ''}`}
            aria-label="Main"
          >
            <div className="nav-burger-drawer-inner">
              <div className="nav-burger-links">
                {navLinks}
                {managePagesLink}
              </div>
            </div>
          </nav>
        </>
      )}
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
