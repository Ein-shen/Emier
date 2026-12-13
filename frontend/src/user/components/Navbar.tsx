import { Signout } from "../Signout"
import { ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export const Navbar = () => {

  // true = dropdown open, false = dropdown closed
  const [showAccount, setShowAccount] = useState(false)

  // Reference to the dropdown container
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {

    if (!showAccount) return

    // Detect clicks outside
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowAccount(false)
      }
    }

    // Close when pressing Escape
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

  return (
    <div className="w-full">

      <div className="h-16 flex items-center justify-between px-6 bg-green-300 border-b border-black">

        <h1 className="font-bold text-lg pl-12">
          Boomier
        </h1>

        {/* Account Dropdown */}
        <div ref={menuRef} className="relative">

          <button
            type="button"
            onClick={() => setShowAccount(!showAccount)}
            className="rounded-md p-1"
          >
            <ChevronDown
              size={20}
              className={showAccount ? "rotate-180" : ""}
            />
          </button>

          {/* Dropdown Content */}
          {showAccount && (
            <div className="absolute border border-1  flex flex-col   items-center rounded-md right-0 top-full mt-2 w-46 rounded-xl shadow-lg bg-white z-50">

              <button className="p-2 text-sm">
                <Signout />
              </button>
              
              <button 
                // onClick={""}
                className="p-2 text-sm">
                Settings
              </button>

              <button 
                // onClick={""}
                className="p-2 text-sm">
                Support
              </button>


            </div>
          )}

        </div>

      </div>

    </div>
  )
}