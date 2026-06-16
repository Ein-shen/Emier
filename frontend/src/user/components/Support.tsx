 
 
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"


export const Support = () => {

  const navigate = useNavigate()

  return (
    <div> 

      <div className="flex flex-row gap-2 items-center ">

        <button 
          onClick={() => navigate(-1)}
        
          className="">
          <ArrowLeft />

        </button>
        <header>
         Support
        </header>

        

        
      </div>
      
    </div>
  )
}
