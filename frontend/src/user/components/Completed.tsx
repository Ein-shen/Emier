 
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"

export const Completed = () => {


    const navigate = useNavigate()



  return (
    <div className=""> 

      <div className="relative flex flex-row items-center gap-2">

        <button
          onClick={() => navigate(-1)}
          className="z-10"
        >
          <ArrowLeft />
        </button>

        <header className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="font-bold text-xl">
            Completed Task
          </h1>
        </header>

      </div>
      
    </div>
  )
}
