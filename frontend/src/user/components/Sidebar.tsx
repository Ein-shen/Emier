import { LayoutDashboard, CheckSquare } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
  { label: 'Task', path: '/dashboard/task', icon: CheckSquare },
]

export const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside
      aria-label="Sidebar navigation"
      className="
        flex h-full w-full flex-col overflow-y-auto
        rounded-xl bg-white
        sm:rounded-2xl lg:rounded-3xl
      "
    >
      <div className="w-full space-y-2 px-2 pt-4 lg:space-y-3 lg:px-4 lg:pt-10">
        {navItems.map(({ label, path, icon: Icon }) => {
          const isActive =
            location.pathname === path ||
            location.pathname.startsWith(path + '/')

          return (
            <button
              key={label}
              type="button"
              onClick={() => navigate(path)}
              aria-label={label}
              title={label}
              className={`
                flex w-full items-center justify-center gap-3
                rounded-lg p-2.5 text-left text-base font-bold
                transition-colors lg:justify-start lg:px-5 lg:py-2
                ${
                  isActive
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="hidden lg:inline">{label}</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}