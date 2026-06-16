 
import { Signout } from "../Signout"
import { ChevronDown } from "lucide-react"
export const Navbar = () => {
  return (
    <div className="w-full">
     <div className="h-16 flex flex-row border-b border-b-1 bg-green-300 border-black items-center justify-between  px-6 ">
        <header className="text-left ">
          <h1 className="font-bold text-lg pl-12">
            Boomier
          </h1>
        </header>

      
 
      <div className="flex flex-row gap-2 items-center ">

          <button>

            <ChevronDown />
          </button>

          <button className="border border-2 rounded-md p-2 font-bold text-md ">
            <Signout />

          </button>

      </div>
    
        


        
      </div>
      


    </div>
  )
}
 