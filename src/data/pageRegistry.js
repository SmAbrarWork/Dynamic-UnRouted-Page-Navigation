import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Dashboard from '../pages/Dashboard'
import Settings from '../pages/Settings'
import Profile from '../pages/Profile'

/**
 * All pages in the app. mainNav: true = shown in main nav and in App.jsx by default.
 * Others are "unrouted" until added via Global Navigation.
 */
export const pageRegistry = [
  { key: 'Home', path: '/', label: 'Home', component: Home, mainNav: true },
  { key: 'About', path: '/about', label: 'About', component: About, mainNav: true },
  { key: 'Contact', path: '/contact', label: 'Contact', component: Contact, mainNav: true },
  { key: 'Dashboard', path: '/dashboard', label: 'Dashboard', component: Dashboard, mainNav: false },
  { key: 'Settings', path: '/settings', label: 'Settings', component: Settings, mainNav: false },
  { key: 'Profile', path: '/profile', label: 'Profile', component: Profile, mainNav: false },
]

export const getPageByKey = (key) => pageRegistry.find((p) => p.key === key)
export const mainNavPages = () => pageRegistry.filter((p) => p.mainNav)
export const allUnroutedKeys = () => pageRegistry.filter((p) => !p.mainNav).map((p) => p.key)
