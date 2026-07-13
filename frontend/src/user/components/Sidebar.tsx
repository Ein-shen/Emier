
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  {
    label: 'Overview',
    path: '/dashboard/overview',
  },
  {
    label: 'Task',
    path: '/dashboard/task',
  },
]

export const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  // Controls whether the mobile sidebar is open or closed
  const [isOpen, setIsOpen] = useState<boolean>(false)

  // Navigate to another page and close the mobile sidebar
  const handleNavigate = (path: string) => {
    navigate(path)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="md:hidden fixed left-4 top-[4.75rem] z-30 flex items-center gap-2 rounded-md border border-gray-300 bg-green-200 px-2 py-2"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Background Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-black/50 z-30"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-16 bottom-0 z-40 flex w-56 flex-col border-r border-gray-300 bg-green-200 overflow-y-auto transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
        style={{
          transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >

        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
          className="md:hidden absolute top-2 right-2 rounded-md p-1 hover:bg-green-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Main Navigation */}
        <div className="w-full space-y-3 px-4 pt-10">

          {navItems.map(({ label, path }) => {

            // Check if the current URL matches this navigation path
            const isActive =
              location.pathname === path ||
              location.pathname.startsWith(path + '/')

            return (
              <button
                key={label}
                onClick={() => handleNavigate(path)}
                className={`w-full rounded-md border border-black-300 p-2 px-5 text-left font-bold text-md transition-colors hover:bg-green-300 ${
                  isActive ? 'bg-green-300' : 'bg-green-200'
                }`}
              >
                {label}
              </button>
            )
          })}

        </div>
      </div>
    </>
  )
}
