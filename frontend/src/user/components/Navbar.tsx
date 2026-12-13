import { useState, useRef, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { ChevronDown, ChevronRight, Settings, Shield, LogOut } from "lucide-react"
import { Signout } from "../Signout"

export const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [showAccount, setShowAccount] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close the menu whenever the route changes
  useEffect(() => {
    setShowAccount(false)
  }, [location.pathname])

  // Close on outside click or Escape
  useEffect(() => {
    if (!showAccount) return

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowAccount(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowAccount(false)
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [showAccount])

  // Navigate and close the menu
  const go = (path: string) => {
    setShowAccount(false)
    navigate(path)
  }

  return (
    <div className="w-full">
      <div className="h-16 flex items-center justify-between px-6 bg-green-300 border-b border-black">
        <h1 className="font-bold text-lg pl-12">Boomier</h1>

        {/* Account Dropdown */}
        <div ref={menuRef} className="relative flex flex-row items-center gap-2">
          <span 
            onClick={() => navigate("/dashboard/profile")}
            className="border border-1 rounded-full p-5">

          </span>
          <button
            type="button"
            onClick={() => setShowAccount((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={showAccount}
            className="rounded-md p-1"
          >
            <ChevronDown
              size={20}
              className={showAccount ? "rotate-180" : ""}
            />
          </button>

          {showAccount && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-2 w-56 border rounded-xl shadow-lg bg-white z-50 p-2 flex flex-col"
            >
              {/* Profile */}
              <button
                type="button"
                role="menuitem"
                onClick={() => go("/dashboard/profile")}
                className="flex items-center justify-between w-full p-3 text-sm text-left border-b rounded-md hover:bg-gray-100"
              >
                <span className="flex items-center gap-3">
                  <span className="border rounded-full p-4" />
                  Profile
                </span>
                <ChevronRight size={18} />
              </button>

              {/* Settings */}
              <button
                type="button"
                role="menuitem"
                onClick={() => go("/dashboard/settings")}
                className="flex items-center gap-2 w-full p-3 text-sm text-left border-b rounded-md hover:bg-gray-100"
              >
                <Settings size={18} />
                Settings
              </button>

              {/* Support */}
              <button
                type="button"
                role="menuitem"
                onClick={() => go("/dashboard/support")}
                className="flex items-center gap-2 w-full p-3 text-sm text-left border-b rounded-md hover:bg-gray-100"
              >
                <Shield size={18} />
                Support
              </button>

              {/* Logout */}
              <div
                role="menuitem"
                className="flex items-center gap-2 w-full p-3 text-sm rounded-md hover:bg-gray-100"
              >
                <LogOut size={18} />
                <Signout />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}