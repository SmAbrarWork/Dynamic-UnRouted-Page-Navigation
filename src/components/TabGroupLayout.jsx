import { Outlet } from 'react-router-dom'

/**
 * Just wraps the outlet. Tab bar is shown by Layout (including on Manage page).
 */
function TabGroupLayout() {
  return <Outlet />
}

export default TabGroupLayout
