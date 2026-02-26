import { Routes, Route } from 'react-router-dom'
import { DynamicRoutesProvider } from './context/DynamicRoutesContext'
import { useDynamicRoutes } from './context/useDynamicRoutes'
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
          (group.pages || []).map((entry) => {
            const page = getPageByKey(entry.pageKey)
            if (!page) return null
            const path = (entry.path || page.path).replace(/^\//, '')
            const PageComponent = page.component
            return (
              <Route
                key={`${group.id}-${entry.pageKey}`}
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
