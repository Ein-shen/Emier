import { useState, useRef, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import {  ChevronRight, Settings, Shield, LogOut } from "lucide-react"
import { Signout } from "../Signout"
import { Search } from "lucide-react"
export const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [showAccount, setShowAccount] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setShowAccount(false)
  }, [location.pathname])

  useEffect(() => {
    if (!showAccount) return

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowAccount(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowAccount(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [showAccount])

  const go = (path: string) => {
    setShowAccount(false)
    navigate(path)
  }

  return (
    <header
      className="
        box-border flex h-16 w-full min-w-0
        items-center justify-between gap-2
        rounded-xl bg-white px-3
        sm:rounded-2xl sm:px-5
        lg:rounded-3xl
        theme-card
      "
    >
      
      {/* Account Menu */}
      <div ref={menuRef} className="relative flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={() => navigate("/dashboard/profile")}
          aria-label="Open profile"
          className="h-8 w-8 rounded-full border sm:h-10 sm:w-10"
        />

        {/* <button
          type="button"
          onClick={() => setShowAccount((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={showAccount}
          aria-label="Toggle account menu"
          className="rounded-md p-1"
        >
          <ChevronDown
            size={20}
            className={`transition-transform ${showAccount ? "rotate-180" : ""}`}
          />
        </button> */}


        

        {showAccount && (
          <div
            role="menu"
            className="
              absolute right-0 top-full z-50 mt-2
              flex w-52 max-w-[calc(100vw-1.5rem)]
              flex-col rounded-xl border
              bg-white p-2 shadow-lg
            "
          >
            <button
              role="menuitem"
              onClick={() => go("/dashboard/profile")}
              className="flex items-center gap-3 rounded-lg p-3 text-left hover:bg-gray-100"
            >
              <ChevronRight size={18} />
              Profile
            </button>

            <button
              role="menuitem"
              onClick={() => go("/dashboard/settings")}
              className="flex items-center gap-3 rounded-lg p-3 text-left hover:bg-gray-100"
            >
              <Settings size={18} />
              Settings
            </button>

            <button
              role="menuitem"
              onClick={() => go("/dashboard/support")}
              className="flex items-center gap-3 rounded-lg p-3 text-left hover:bg-gray-100"
            >
              <Shield size={18} />
              Support
            </button>

            <div className="my-1 border-t" />

            <div className="flex items-center gap-3 rounded-lg p-3">
              <LogOut size={18} />
              <Signout />
            </div>
          </div>
        )}
      </div>

      <form className="flex items-center gap-2 relative flex shrink-0">
          <input
          placeholder="Look for task"
          className="border border-black-1 text-sm pl-2 rounded-md p-1.5"
          />
          <button className="  theme-primary  text-sm font-bold   flex flex-row items-center gap-1 rounded-md p-2">
          <Search size={14}/>
              Search
          </button>

        </form>
    </header>

    
  )
}