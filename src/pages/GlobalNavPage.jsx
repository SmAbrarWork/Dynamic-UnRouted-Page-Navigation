import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDynamicRoutes } from '../context/useDynamicRoutes'

function GlobalNavPage() {
  const {
    unroutedPages,
    pagesInNav,
    addTabGroup,
    removePagesFromNav,
    getPageByKey,
    navLayout,
    setNavLayout,
  } = useDynamicRoutes()

  const [dropdownPageKey, setDropdownPageKey] = useState('')
  const [routeName, setRouteName] = useState('')
  const [elementName, setElementName] = useState('')
  const [removeSelected, setRemoveSelected] = useState(new Set())
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  const handleDropdownChange = (e) => {
    const key = e.target.value
    setDropdownPageKey(key)
    if (key) {
      const p = getPageByKey(key)
      setRouteName(p ? p.path.replace(/^\//, '') : key.toLowerCase())
      setElementName(p ? p.label : key)
    } else {
      setRouteName('')
      setElementName('')
    }
  }

  const toggleRemove = (key) => {
    setRemoveSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const selectAllRemove = () => {
    if (removeSelected.size === pagesInNav.length) setRemoveSelected(new Set())
    else setRemoveSelected(new Set(pagesInNav.map((p) => p.key)))
  }

  const handleAdd = () => {
    if (!dropdownPageKey.trim()) {
      setMessage({ type: 'error', text: 'Select a page from the dropdown.' })
      return
    }
    const p = getPageByKey(dropdownPageKey)
    const path = routeName.trim().replace(/^\//, '') || (p ? p.path.replace(/^\//, '') : dropdownPageKey.toLowerCase())
    const label = elementName.trim() || p?.label || dropdownPageKey
    addTabGroup([{ pageKey: dropdownPageKey, path, label }])
    setMessage({
      type: 'success',
      text: `Added "${label}" to the navigation at /${path}.`,
      pageKeys: [dropdownPageKey],
      navigatePath: '/' + path,
    })
    setDropdownPageKey('')
    setRouteName('')
    setElementName('')
  }

  const handleRemove = () => {
    if (removeSelected.size === 0) {
      setMessage({ type: 'error', text: 'Select at least one page to remove.' })
      return
    }
    removePagesFromNav(Array.from(removeSelected))
    setMessage({
      type: 'success',
      text: `Removed ${removeSelected.size} page${removeSelected.size > 1 ? 's' : ''} from the navigation.`,
    })
    setRemoveSelected(new Set())
  }

  const dismissMessage = () => setMessage(null)

  return (
    <div className="manage-page">
      <header className="manage-page-header">
        <h1 className="manage-page-title">Manage pages</h1>
        <p className="manage-page-subtitle">
          Add or remove pages from the main navigation. Assign route path and display name when adding.
        </p>
      </header>

      {message && (
        <div
          className={`manage-message manage-message--${message.type}`}
          role="alert"
        >
          <span className="manage-message-text">{message.text}</span>
          {message.pageKeys?.length > 0 && message.navigatePath && (
            <div className="manage-message-actions">
              <button
                type="button"
                className="manage-message-btn"
                onClick={() => navigate(message.navigatePath)}
              >
                Open page
              </button>
            </div>
          )}
          <button
            type="button"
            className="manage-message-dismiss"
            onClick={dismissMessage}
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}

      <div className="manage-sections">
        <section className="manage-section">
          <div className="manage-section-head">
            <h2 className="manage-section-title">Navigation layout</h2>
            <p className="manage-section-desc">
              Choose how the main navigation appears: horizontal bar or burger menu.
            </p>
          </div>
          <div className="manage-layout-toggle">
            <button
              type="button"
              className={`manage-layout-btn ${navLayout === 'horizontal' ? 'active' : ''}`}
              onClick={() => setNavLayout('horizontal')}
              aria-pressed={navLayout === 'horizontal'}
            >
              Horizontal
            </button>
            <button
              type="button"
              className={`manage-layout-btn ${navLayout === 'burger' ? 'active' : ''}`}
              onClick={() => setNavLayout('burger')}
              aria-pressed={navLayout === 'burger'}
            >
              Burger
            </button>
          </div>
        </section>

        <section className="manage-section">
          <div className="manage-section-head">
            <h2 className="manage-section-title">Add to navigation</h2>
            <p className="manage-section-desc">
              Choose an unrouted page from the dropdown, set the route path and display name, then add it to the tab bar.
            </p>
          </div>
          {unroutedPages.length === 0 ? (
            <div className="manage-empty">
              <p>All available pages are already in the navigation.</p>
            </div>
          ) : (
            <div className="manage-add-form">
              <label className="manage-form-label">
                Page to add
                <select
                  className="manage-select"
                  value={dropdownPageKey}
                  onChange={handleDropdownChange}
                  aria-label="Select page to add"
                >
                  <option value="">— Select a page —</option>
                  {unroutedPages.map((page) => (
                    <option key={page.key} value={page.key}>
                      {page.label}
                    </option>
                  ))}
                </select>
              </label>
              {dropdownPageKey && (
                <>
                  <label className="manage-form-label">
                    Route name (URL path)
                    <input
                      type="text"
                      className="manage-input"
                      placeholder="e.g. my-dashboard"
                      value={routeName}
                      onChange={(e) => setRouteName(e.target.value)}
                      aria-label="Route name"
                    />
                    <span className="manage-form-hint">Route will work at /{routeName || '…'}</span>
                  </label>
                  <label className="manage-form-label">
                    Element name (display in nav)
                    <input
                      type="text"
                      className="manage-input"
                      placeholder="e.g. My Dashboard"
                      value={elementName}
                      onChange={(e) => setElementName(e.target.value)}
                      aria-label="Display name"
                    />
                  </label>
                </>
              )}
              <button
                type="button"
                className="manage-btn manage-btn--primary"
                onClick={handleAdd}
                disabled={!dropdownPageKey}
              >
                Add to tab
              </button>
            </div>
          )}
        </section>

        <section className="manage-section">
          <div className="manage-section-head">
            <h2 className="manage-section-title">In the tab</h2>
            <p className="manage-section-desc">
              Pages currently in the main navigation. Select and remove to hide them from the top bar.
            </p>
            {pagesInNav.length > 0 && (
              <div className="manage-section-toolbar">
                <button
                  type="button"
                  className="manage-btn manage-btn--secondary"
                  onClick={selectAllRemove}
                >
                  {removeSelected.size === pagesInNav.length ? 'Deselect all' : 'Select all'}
                </button>
                <button
                  type="button"
                  className="manage-btn manage-btn--danger"
                  onClick={handleRemove}
                  disabled={removeSelected.size === 0}
                >
                  Remove selected
                </button>
                {removeSelected.size > 0 && (
                  <span className="manage-count">{removeSelected.size} selected</span>
                )}
              </div>
            )}
          </div>
          {pagesInNav.length === 0 ? (
            <div className="manage-empty">
              <p>No extra pages in the navigation yet. Add some above.</p>
            </div>
          ) : (
            <ul className="manage-list">
              {pagesInNav.map((page) => (
                <li key={page.key}>
                  <label className="manage-card">
                    <input
                      type="checkbox"
                      checked={removeSelected.has(page.key)}
                      onChange={() => toggleRemove(page.key)}
                      className="manage-card-checkbox"
                    />
                    <span className="manage-card-label">{page.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default GlobalNavPage
