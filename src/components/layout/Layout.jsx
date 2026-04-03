import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { useSidebar } from '@/hooks/useSidebar'

export default function Layout() {
  const { collapsed, toggle } = useSidebar()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar collapsed={collapsed} onToggle={toggle} />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1280px] mx-auto px-8 py-7">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
