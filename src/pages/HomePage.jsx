import { useNavigate } from 'react-router-dom'
import { NAV_CONFIG } from '@/config/navigation'

const colorMap = {
  indigo:  { bg: 'bg-indigo-50',  icon: 'text-indigo-600',  border: 'border-indigo-200',  badge: 'bg-indigo-100 text-indigo-700'  },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-700' },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600',   border: 'border-amber-200',   badge: 'bg-amber-100 text-amber-700'   },
  purple:  { bg: 'bg-purple-50',  icon: 'text-purple-600',  border: 'border-purple-200',  badge: 'bg-purple-100 text-purple-700'  },
  rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600',    border: 'border-rose-200',    badge: 'bg-rose-100 text-rose-700'    },
  sky:     { bg: 'bg-sky-50',     icon: 'text-sky-600',     border: 'border-sky-200',     badge: 'bg-sky-100 text-sky-700'     },
}

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Goods Portal</h1>
        <p className="text-muted-foreground mt-1">업무 메뉴를 선택하세요.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {NAV_CONFIG.map(domain => {
          const colors = colorMap[domain.color] ?? colorMap.indigo
          const Icon = domain.icon

          return (
            <div
              key={domain.key}
              className={`bg-white rounded-xl border ${colors.border} shadow-sm hover:shadow-md transition-shadow cursor-pointer group`}
              onClick={() => navigate(domain.children[0].path)}
            >
              {/* 카드 헤더 */}
              <div className={`${colors.bg} rounded-t-xl p-5 flex items-center gap-3`}>
                <div className={`${colors.icon} p-2 rounded-lg bg-white/70`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h2 className="font-semibold text-foreground text-base leading-tight">
                    {domain.label}
                  </h2>
                  <p className="text-[12px] text-muted-foreground mt-0.5">
                    {domain.description}
                  </p>
                </div>
              </div>

              {/* 서브 메뉴 링크 목록 */}
              <div className="px-5 py-3 space-y-1">
                {domain.children.map(child => (
                  <button
                    key={child.key}
                    onClick={e => { e.stopPropagation(); navigate(child.path) }}
                    className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-[13px] text-muted-foreground hover:text-foreground hover:${colors.bg} transition-colors`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${colors.icon} shrink-0`} />
                    {child.label}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
