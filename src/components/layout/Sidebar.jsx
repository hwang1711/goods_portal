import { useState } from 'react'
import { useLocation, NavLink } from 'react-router-dom'
import { ChevronDown, ChevronRight, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { NAV_CONFIG, HOME_NAV } from '@/config/navigation'
import { cn } from '@/lib/utils'

export default function Sidebar({ collapsed, onToggle }) {
  const { pathname } = useLocation()

  const activeDomainKey = NAV_CONFIG.find(domain =>
    domain.children.some(child => pathname.startsWith(child.path))
  )?.key

  const [openSections, setOpenSections] = useState(() => {
    const init = {}
    NAV_CONFIG.forEach(d => { init[d.key] = d.key === activeDomainKey })
    return init
  })

  const toggleSection = (key) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <aside
      className={cn(
        'flex flex-col bg-white border-r transition-all duration-200 shrink-0',
        collapsed ? 'w-14' : 'w-60',
      )}
      style={{ borderColor: 'var(--gray-200)' }}
    >
      {/* 접기/펼치기 */}
      <div className="flex items-center justify-end px-2 py-2" style={{ borderBottom: '1px solid var(--gray-200)' }}>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-md transition-colors"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--gray-100)'; e.currentTarget.style.color = 'var(--text-primary)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' }}
          title={collapsed ? '메뉴 펼치기' : '메뉴 접기'}
        >
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* 홈 링크 */}
      <div className="px-2 py-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) => cn(
            'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
            collapsed && 'justify-center px-2',
          )}
          style={({ isActive }) => isActive
            ? { background: 'var(--brand-primary-tint)', color: 'var(--brand-primary)' }
            : { color: 'var(--text-secondary)' }
          }
          title={collapsed ? '홈' : undefined}
        >
          <HOME_NAV.icon size={16} className="shrink-0" />
          {!collapsed && <span>{HOME_NAV.label}</span>}
        </NavLink>
      </div>

      <div className="mx-3" style={{ borderTop: '1px solid var(--gray-200)' }} />

      {/* 도메인 섹션 */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
        {NAV_CONFIG.map(domain => {
          const isOpen = openSections[domain.key]
          const isActiveDomain = domain.key === activeDomainKey

          return (
            <div key={domain.key}>
              <button
                onClick={() => !collapsed && toggleSection(domain.key)}
                className={cn(
                  'w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  collapsed && 'justify-center px-2',
                )}
                style={{ color: isActiveDomain ? 'var(--brand-primary)' : 'var(--text-primary)' }}
                onMouseEnter={e => { if (!isActiveDomain) e.currentTarget.style.background = 'var(--gray-100)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                title={collapsed ? domain.label : undefined}
              >
                <domain.icon size={16} className="shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{domain.label}</span>
                    {isOpen
                      ? <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
                      : <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
                    }
                  </>
                )}
              </button>

              {!collapsed && isOpen && (
                <div className="mt-0.5 space-y-0.5">
                  {domain.children.map(child => (
                    <NavLink
                      key={child.key}
                      to={child.path}
                      className="flex items-center gap-2 ml-4 rounded-md px-3 py-1.5 text-[13px] transition-colors"
                      style={({ isActive }) => isActive
                        ? { background: 'var(--brand-primary-tint)', color: 'var(--brand-primary)', fontWeight: 600 }
                        : { color: 'var(--text-secondary)' }
                      }
                      onMouseEnter={e => { if (!e.currentTarget.style.fontWeight) e.currentTarget.style.background = 'var(--gray-100)' }}
                      onMouseLeave={e => { /* NavLink handles active state */ }}
                    >
                      <span className="w-1 h-1 rounded-full bg-current opacity-60 shrink-0" />
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
