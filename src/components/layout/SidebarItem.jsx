import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

export default function SidebarItem({ icon: Icon, label, path, depth = 0 }) {
  return (
    <NavLink
      to={path}
      end={path === '/'}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors',
          depth === 0
            ? 'font-medium'
            : 'ml-4 font-normal text-[13px]',
          isActive
            ? 'bg-primary/10 text-primary font-semibold'
            : 'text-muted-foreground hover:bg-accent hover:text-foreground',
        )
      }
    >
      {Icon && <Icon size={depth === 0 ? 16 : 14} className="shrink-0" />}
      <span>{label}</span>
    </NavLink>
  )
}
