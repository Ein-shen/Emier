//  import { useState } from "react"
import { Link } from "react-router-dom"

export const Home = () => {


   


  return (
    <div>
      <header >
        <div className="flex justify-between h-16 flex flex-row border-b border-b-1 bg-green-300 border-black items-center">
            <h1 className="text-left px-6 font-bold text-lg"> 
              Boomier

            </h1>



            <div className="gap-2 pr-5">

            <Link to="/signup"
              
              className="p-2 border border-1 rounded-md text-xs font-bold">
              Signup
            </Link>

            </div>
           
        </div>
      </header>

    </div>
  )
}
