import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDynamicRoutes } from '../context/DynamicRoutesContext'

function GlobalNavPage() {
  const {
    unroutedPages,
    pagesInNav,
    addTabGroup,
    removePagesFromNav,
    getPageByKey,
  } = useDynamicRoutes()

  const [addSelected, setAddSelected] = useState(new Set())
  const [removeSelected, setRemoveSelected] = useState(new Set())
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  const toggleAdd = (key) => {
    setAddSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const toggleRemove = (key) => {
    setRemoveSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const selectAllAdd = () => {
    if (addSelected.size === unroutedPages.length) setAddSelected(new Set())
    else setAddSelected(new Set(unroutedPages.map((p) => p.key)))
  }

  const selectAllRemove = () => {
    if (removeSelected.size === pagesInNav.length) setRemoveSelected(new Set())
    else setRemoveSelected(new Set(pagesInNav.map((p) => p.key)))
  }

  const handleAdd = () => {
    if (addSelected.size === 0) {
      setMessage({ type: 'error', text: 'Select at least one page to add.' })
      return
    }
    const keys = Array.from(addSelected)
    addTabGroup(keys)
    setMessage({
      type: 'success',
      text: `Added ${keys.length} page${keys.length > 1 ? 's' : ''} to the navigation.`,
      pageKeys: keys,
    })
    setAddSelected(new Set())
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
          Add or remove pages from the main navigation. Changes appear in the top bar immediately.
        </p>
      </header>

      {message && (
        <div
          className={`manage-message manage-message--${message.type}`}
          role="alert"
        >
          <span className="manage-message-text">{message.text}</span>
          {message.pageKeys?.length > 0 && (
            <div className="manage-message-actions">
              {message.pageKeys.map((key) => {
                const p = getPageByKey(key)
                return p ? (
                  <button
                    key={key}
                    type="button"
                    className="manage-message-btn"
                    onClick={() => navigate(p.path)}
                  >
                    Open {p.label}
                  </button>
                ) : null
              })}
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
            <h2 className="manage-section-title">Add to navigation</h2>
            <p className="manage-section-desc">
              These pages exist in the app but are not in the top bar yet.
            </p>
            {unroutedPages.length > 0 && (
              <div className="manage-section-toolbar">
                <button
                  type="button"
                  className="manage-btn manage-btn--secondary"
                  onClick={selectAllAdd}
                >
                  {addSelected.size === unroutedPages.length ? 'Deselect all' : 'Select all'}
                </button>
                <button
                  type="button"
                  className="manage-btn manage-btn--primary"
                  onClick={handleAdd}
                  disabled={addSelected.size === 0}
                >
                  Add to tab
                </button>
                {addSelected.size > 0 && (
                  <span className="manage-count">{addSelected.size} selected</span>
                )}
              </div>
            )}
          </div>
          {unroutedPages.length === 0 ? (
            <div className="manage-empty">
              <p>All available pages are already in the navigation.</p>
            </div>
          ) : (
            <ul className="manage-list">
              {unroutedPages.map((page) => (
                <li key={page.key}>
                  <label className="manage-card">
                    <input
                      type="checkbox"
                      checked={addSelected.has(page.key)}
                      onChange={() => toggleAdd(page.key)}
                      className="manage-card-checkbox"
                    />
                    <span className="manage-card-label">{page.label}</span>
                    <span className="manage-card-path">{page.path}</span>
                  </label>
                </li>
              ))}
            </ul>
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
                    <span className="manage-card-path">{page.path}</span>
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
