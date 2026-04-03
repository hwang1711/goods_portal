import { useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { NAV_CONFIG, HOME_NAV } from '@/config/navigation'

function getBreadcrumb(pathname) {
  if (pathname === '/') return [{ label: '홈' }]
  for (const domain of NAV_CONFIG) {
    for (const child of domain.children) {
      if (pathname.startsWith(child.path)) {
        return [{ label: domain.label }, { label: child.label }]
      }
    }
  }
  return [{ label: '홈' }]
}

export default function TopBar() {
  const { pathname } = useLocation()
  const crumbs = getBreadcrumb(pathname)

  return (
    <header className="h-12 flex items-center px-4 shrink-0" style={{ background: 'var(--brand-navy)' }}>
      <span className="text-white font-bold text-base tracking-tight mr-6 shrink-0">
        Goods Portal
      </span>
      <nav className="flex items-center gap-1 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
        <HOME_NAV.icon size={13} style={{ color: 'rgba(255,255,255,0.5)' }} />
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight size={12} style={{ color: 'rgba(255,255,255,0.35)' }} />
            <span style={i === crumbs.length - 1 ? { color: '#fff', fontWeight: 600 } : {}}>
              {crumb.label}
            </span>
          </span>
        ))}
      </nav>
    </header>
  )
}
