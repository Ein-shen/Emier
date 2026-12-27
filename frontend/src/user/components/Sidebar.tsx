import { useState } from 'react'
import {
  LayoutDashboard,
  CheckSquare,
  CircleCheck,
  Timer,
  Settings,
  Shield,
  LogOut,
  User,
  ChevronRight,
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Signout } from '../Signout'
import emierLogo from '../../assets/emier-logo.png'
import emierIcon from '../../assets/emier-icon.png'

const navItems = [
  { label: 'Dashboard', path: '/dashboard/overview', icon: LayoutDashboard },
  { label: 'Task', path: '/dashboard/task', icon: CheckSquare },
  { label: 'Completed', path: '/dashboard/completed', icon: CircleCheck },
  { label: 'Pending', path: '/dashboard/pending', icon: Timer },
]

const extra = [
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  { label: 'Profile', path: '/dashboard/profile', icon: User },
  { label: 'Support', path: '/dashboard/support', icon: Shield },
]

export const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  // fades and slides the text (always visible on desktop)
  const textStyle = `
    overflow-hidden whitespace-nowrap transition-all duration-300
    lg:ml-3 lg:max-w-40 lg:opacity-100
    ${open ? 'ml-3 max-w-40 opacity-100' : 'ml-0 max-w-0 opacity-0'}
  `

  const renderItem = ({ label, path, icon: Icon }: (typeof navItems)[number]) => (
    <button
      key={label}
      type="button"
      title={label}
      aria-label={label}
      onClick={() => {
        navigate(path)
        setOpen(false)
      }}
      className={`
        flex w-full items-center rounded-lg p-2.5 font-bold lg:px-5
        ${(
          location.pathname === path ||
          (path === '/dashboard/task' && location.pathname.startsWith('/dashboard/task/'))
        ) ? 'theme-active' : 'theme-text theme-hover'}
      `}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span className={textStyle}>{label}</span>
    </button>
  )

  return (
    <div className="relative h-full w-full">
      {/* 50% black background */}
      <div
        onClick={() => setOpen(false)}
        className={`
          fixed inset-0 bg-black/50 transition-opacity duration-300 lg:hidden
          ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}
        `}
      />

      {/* only the width changes when opening */}
      <div
        className={`
          absolute inset-y-0 left-0 transition-[width] duration-300 ease-in-out lg:w-full
          ${open ? 'w-64' : 'w-full'}
        `}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="theme-primary absolute top-1/2 -right-3 z-10 rounded-full p-1 lg:hidden"
        >
          <ChevronRight
            size={16}
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        <aside
          className={`
            theme-card flex h-full flex-col overflow-hidden rounded-2xl px-2 pb-4
            transition-[padding] duration-300 lg:rounded-3xl lg:px-4 lg:pt-4
            ${open ? 'pt-4' : 'pt-0'}
          `}
        >
          {/* logo */}
          <div
            className={`
              relative shrink-0 transition-[height] duration-300 lg:h-24
              ${open ? 'h-24' : 'h-16'}
            `}
          >
            <img
              src={emierIcon}
              alt=""
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 lg:hidden ${open ? 'opacity-0' : 'opacity-100'}`}
            />
            <img
              src={emierLogo}
              alt="Emier"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 lg:opacity-100 ${open ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>

          {/* top menu */}
          <div className="mt-15 flex flex-col gap-1">
            <span className={`overflow-hidden px-2.5 text-sm font-semibold whitespace-nowrap text-violet-600 transition-opacity duration-300 lg:px-5 lg:opacity-100 ${open ? 'opacity-100' : 'opacity-0'}`}>
              Menu
            </span>
            {navItems.map(renderItem)}
          </div>

          {/* bottom menu */}
          <div className="mt-auto flex flex-col gap-1">
            <span className={`overflow-hidden px-2.5 text-sm font-semibold whitespace-nowrap text-violet-600 transition-opacity duration-300 lg:px-5 lg:opacity-100 ${open ? 'opacity-100' : 'opacity-0'}`}>
              General
            </span>
            {extra.map(renderItem)}

            {/* space above Logout */}
            <div className="pt-[clamp(0.75rem,5vh,2.5rem)]">
              <Signout
                title="Logout"
                aria-label="Logout"
                className="theme-text theme-hover flex w-full items-center rounded-lg p-2.5 font-bold lg:px-5"
              >
                <LogOut className="h-5 w-5 shrink-0" />
                <span className={textStyle}>Logout</span>
              </Signout>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}