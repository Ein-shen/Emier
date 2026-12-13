import { Signout } from "../Signout"
import { ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { Settings } from "lucide-react"
import { Shield } from "lucide-react"
import { LogOut } from "lucide-react"

export const Navbar = () => {
  const navigate = useNavigate()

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
            <div className="absolute border border-1  flex flex-col   items-left rounded-md right-0 top-full mt-2 w-56 rounded-xl shadow-lg bg-white z-50">

              <div className="  w-full p-4">

                <div 
                   onClick={() => navigate("/dashboard/profile")}
                  className="border-b border-1 w-48 flex justify-between pl-3 py-4 p-3 items-center rounded-md">
                  <div className="flex flex-row">
                     <span className="border border-1 rounded-full p-5">

                      </span>
                      <button 
                     
                      className="p-2 text-sm text-left">
                      Profile
                    </button>

                  </div>
                 

                <div className="relative">
                  <span>
                    <ChevronRight />
                  </span>
                </div>

                </div>
                
                
              </div>

              <button 
                onClick={() => navigate("/dashboard/settings")}
                className="p-2 text-sm text-left border-b border-b-1 flex flex-row items-center gap-2">

                <Settings />
                Settings

                
              </button>

              <button 
                onClick={() => navigate("/dashboard/support")}
                className="p-2 text-sm text-left border-b border-b-1 flex flex-row items-center gap-2 ">

               <Shield />
                Support

                
              </button>


              <button className="p-2 text-sm text-left flex flex-row items-center gap-2">
                <LogOut />
                <Signout />

              </button>
              


            </div>
          )}

        </div>

      </div>

    </div>
  )
}