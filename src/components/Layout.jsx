import { Outlet, NavLink } from 'react-router-dom'
import { useDynamicRoutes } from '../context/DynamicRoutesContext'

function Layout() {
  const { pagesInNav } = useDynamicRoutes()

  const linkClass = ({ isActive }) => (isActive ? 'link active' : 'link')

  return (
    <div className="layout">
      <nav className="nav">
        <div className="nav-left">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
          {pagesInNav.map((p) => (
            <NavLink key={p.key} to={p.path} className={linkClass} end={p.path !== '/'}>
              {p.label}
            </NavLink>
          ))}
        </div>
        <NavLink to="/global-nav" className={({ isActive }) => `link nav-right ${isActive ? 'active' : ''}`}>
          Manage pages
        </NavLink>
      </nav>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
