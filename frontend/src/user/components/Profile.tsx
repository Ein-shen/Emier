 
 
// import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"


export const Profile = () => {
      const navigate = useNavigate()
  return (
    <div> 
      <div className="relative flex flex-row items-center gap-2">

        {/* <button
          onClick={() => navigate(-1)}
          className="z-10"
        >
          <ArrowLeft />
        </button> */}

        <header className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="font-bold text-xl">
            Profile
          </h1>
        </header>

      

      </div>


        <div className="flex flex-row items-center justify-center gap-4 pt-15 ">
          <div className="border border-1 rounded-md h-24 w-28">

          </div>
          <div className="flex flex-col items-center gap-2 ">
            <h1>
              Name
            </h1>
             <h1>
              Email
            </h1>
          </div>
          
        </div>
      
    </div>
  )
}
