import {
  LayoutDashboard,
  CheckSquare,
  Settings,
  Shield,
  LogOut,
  User,
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Signout } from '../Signout'
import emierLogo from '../../assets/emier-logo.png'
import emierIcon from '../../assets/emier-icon.png'


const navItems = [
  { label: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
  { label: 'Task', path: '/dashboard/task', icon: CheckSquare },
]

const extra = [
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  { label: 'Profile', path: '/dashboard/profile', icon: User },
  { label: 'Support', path: '/dashboard/support', icon: Shield },
]

export const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const renderItem = ({ label, path, icon: Icon }: (typeof navItems)[number]) => {
    const isActive =
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)

    return (
      <button
        key={label}
        type="button"
        onClick={() => navigate(path)}
        aria-label={label}
        aria-current={isActive ? 'page' : undefined}
        title={label}
        className={`
          flex w-full items-center justify-center gap-3
          rounded-lg p-2.5 text-base font-bold transition-colors
          lg:justify-start lg:px-5 lg:py-2
          ${isActive ? 'theme-active' : 'theme-text theme-hover'}
        `}
      >
        <Icon className="h-5 w-5 shrink-0" />
        <span className="hidden lg:inline">{label}</span>
      </button>
    )
  }

    return (
    <aside
      aria-label="Sidebar navigation"
      className="theme-card flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl px-2 py-3 sm:rounded-2xl lg:rounded-3xl lg:px-4 lg:py-5"
    >
      <header className="flex shrink-0 justify-center">
        <picture>
          <source media="(min-width: 1024px)" srcSet={emierLogo} />
          <img
            src={emierIcon}
            alt="Emier"
            className="h-auto max-h-10 w-full object-contain lg:max-h-[clamp(3rem,12vh,6rem)]"
          />
        </picture>
      </header>

      {/* flexible gap below the title */}
      <div className="max-h-9 min-h-2 flex-1" />

      <div className="flex flex-col gap-[clamp(0.25rem,1vh,0.75rem)]">
        {navItems.map(renderItem)}
      </div>

      {/* flexible gap between the two groups */}
      <div className="max-h-54 min-h-3 flex-1" />

      <div className="flex flex-col gap-[clamp(0.25rem,1vh,0.75rem)]">
        {extra.map(renderItem)}
      </div>

      {/* flexible gap above Logout */}
      <div className="max-h-10 min-h-2 flex-1" />

      <Signout
        aria-label="Logout"
        title="Logout"
        className="theme-text theme-hover flex w-full items-center justify-center gap-3 rounded-lg p-2.5 text-base font-bold transition-colors lg:justify-start lg:px-5 lg:py-2"
      >
        <LogOut className="h-5 w-5 shrink-0" />
        <span className="hidden lg:inline">Logout</span>
      </Signout>
    </aside>
  )
}