import { useContext } from 'react'
import { DynamicRoutesContext } from './dynamicRoutesContext'

export function useDynamicRoutes() {
  const ctx = useContext(DynamicRoutesContext)
  if (!ctx) throw new Error('useDynamicRoutes must be used within DynamicRoutesProvider')
  return ctx
}
