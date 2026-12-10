 
import { Signout } from "../Signout"

export const Navbar = () => {
  return (
    <div className="w-full">
     <div className="h-16 flex flex-row border-b border-b-1 bg-green-300 border-black items-center justify-between  ">
        <header className="text-left px-6">
          <h1 className="font-bold text-lg ">
            Boomier
          </h1>
        </header>

      

      <button className="border border-2 rounded-md p-2 font-bold text-md ">
        <Signout />

      </button>
        


        
      </div>
      


    </div>
  )
}
 