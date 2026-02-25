import { createContext, useContext, useMemo, useCallback, useState, useEffect } from 'react'
import { pageRegistry, getPageByKey, allUnroutedKeys } from '../data/pageRegistry'

const STORAGE_KEY = 'page-navigation-tab-groups'

const DynamicRoutesContext = createContext(null)

function migrateGroup(g) {
  if (g.pages && Array.isArray(g.pages)) return g
  if (g.pageKeys && Array.isArray(g.pageKeys)) {
    return {
      id: g.id,
      pages: g.pageKeys.map((k) => {
        const p = getPageByKey(k)
        return {
          pageKey: k,
          path: p ? p.path.replace(/^\//, '') : k.toLowerCase(),
          label: p ? p.label : k,
        }
      }),
    }
  }
  return { id: g.id, pages: [] }
}

function loadTabGroups() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    const list = Array.isArray(parsed) ? parsed : []
    return list.map(migrateGroup)
  } catch {
    return []
  }
}

function saveTabGroups(groups) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(groups))
}

export function DynamicRoutesProvider({ children }) {
  const [tabGroups, setTabGroups] = useState(loadTabGroups)

  useEffect(() => {
    saveTabGroups(tabGroups)
  }, [tabGroups])

  const pageKeysInTabGroups = useMemo(() => {
    const set = new Set()
    tabGroups.forEach((g) => (g.pages || []).forEach((p) => set.add(p.pageKey)))
    return set
  }, [tabGroups])

  const unroutedPages = useMemo(() => {
    const unroutedKeys = allUnroutedKeys()
    return unroutedKeys
      .filter((key) => !pageKeysInTabGroups.has(key))
      .map((key) => getPageByKey(key))
      .filter(Boolean)
  }, [pageKeysInTabGroups])

  const pagesInNav = useMemo(() => {
    const seen = new Set()
    const out = []
    tabGroups.forEach((g) =>
      (g.pages || []).forEach((entry) => {
        if (seen.has(entry.pageKey)) return
        seen.add(entry.pageKey)
        const p = getPageByKey(entry.pageKey)
        if (p) out.push({ ...p, path: '/' + (entry.path || p.path).replace(/^\//, ''), label: entry.label || p.label })
      })
    )
    return out
  }, [tabGroups])

  const addTabGroup = useCallback((pageKeysOrPages) => {
    const id = `tg-${Date.now()}`
    const pages = Array.isArray(pageKeysOrPages)
      ? pageKeysOrPages.map((item) => {
          if (typeof item === 'string') {
            const p = getPageByKey(item)
            return {
              pageKey: item,
              path: p ? p.path.replace(/^\//, '') : item.toLowerCase(),
              label: p ? p.label : item,
            }
          }
          return {
            pageKey: item.pageKey,
            path: (item.path || '').replace(/^\//, ''),
            label: item.label || item.pageKey,
          }
        })
      : []
    if (pages.length === 0) return null
    setTabGroups((prev) => [...prev, { id, pages }])
    return id
  }, [])

  const removeTabGroup = useCallback((id) => {
    setTabGroups((prev) => prev.filter((g) => g.id !== id))
  }, [])

  const removePagesFromNav = useCallback((pageKeysToRemove) => {
    if (!pageKeysToRemove?.length) return
    const set = new Set(pageKeysToRemove)
    setTabGroups((prev) =>
      prev
        .map((g) => ({
          ...g,
          pages: (g.pages || []).filter((p) => !set.has(p.pageKey)),
        }))
        .filter((g) => (g.pages || []).length > 0)
    )
  }, [])

  const getGroupByPageKey = useCallback(
    (pageKey) => tabGroups.find((g) => (g.pages || []).some((p) => p.pageKey === pageKey)),
    [tabGroups]
  )

  const value = useMemo(
    () => ({
      tabGroups,
      unroutedPages,
      pagesInNav,
      addTabGroup,
      removeTabGroup,
      removePagesFromNav,
      getGroupByPageKey,
      pageRegistry,
      getPageByKey,
    }),
    [tabGroups, unroutedPages, pagesInNav, addTabGroup, removeTabGroup, removePagesFromNav, getGroupByPageKey]
  )

  return (
    <DynamicRoutesContext.Provider value={value}>
      {children}
    </DynamicRoutesContext.Provider>
  )
}

export function useDynamicRoutes() {
  const ctx = useContext(DynamicRoutesContext)
  if (!ctx) throw new Error('useDynamicRoutes must be used within DynamicRoutesProvider')
  return ctx
}
