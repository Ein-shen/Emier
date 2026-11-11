//  import { useState } from "react"
import { Link } from "react-router-dom"
import { About } from "./About_Landing"
import { Support_Landing } from "./Support_Landing"
import { Footer } from "./Footer"
export const Home = () => {


   


  return (
    <div className=" animate-fade-in  ">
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

      <div className=" flex flex-row bg-gray-300   pt-10">
        <div className=" w-full  flex flex-col gap-8 p-6 ">

          <h1 className=" font-bold text-xl text-center" >
             This is Emier your Deadline management web App Allow you to do your work and reminds you via email for the deadline 

          </h1>
          <div className="space-x-4 items-right ">
            <Link 
              to="/login"
              className="border border-2 rounded-md font-bold text-md p-2">

              Log in
            </Link>

            <button className="border border-2 rounded-md font-bold text-md p-2">

              Learn more
            </button>

          </div>

        
           
        </div>

        <div className=" w-full font-bold text-xl text-center ">
          You need this for your daily subsity

        </div>
      </div>

      <div className="flex flex-col space-y-12 pb-10 pt-10">
        <About />
        <Support_Landing />
        <Footer />
      </div>

    </div>
  )
}
