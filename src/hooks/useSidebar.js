import { useState } from 'react'

export function useSidebar(defaultCollapsed = false) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const toggle = () => setCollapsed(prev => !prev)
  return { collapsed, toggle }
}
