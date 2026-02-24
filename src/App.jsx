import { Routes, Route } from 'react-router-dom'
import { DynamicRoutesProvider, useDynamicRoutes } from './context/DynamicRoutesContext'
import Layout from './components/Layout'
import TabGroupLayout from './components/TabGroupLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import GlobalNavPage from './pages/GlobalNavPage'
import { getPageByKey } from './data/pageRegistry'

function AppRoutes() {
  const { tabGroups } = useDynamicRoutes()

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="global-nav" element={<GlobalNavPage />} />
        {tabGroups.map((group) =>
          group.pageKeys.map((pageKey) => {
            const page = getPageByKey(pageKey)
            if (!page) return null
            const path = page.path.replace(/^\//, '') // strip leading slash for nested route
            const PageComponent = page.component
            return (
              <Route
                key={`${group.id}-${pageKey}`}
                path={path}
                element={<TabGroupLayout />}
              >
                <Route index element={<PageComponent />} />
              </Route>
            )
          })
        )}
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <DynamicRoutesProvider>
      <AppRoutes />
    </DynamicRoutesProvider>
  )
}

export default App
