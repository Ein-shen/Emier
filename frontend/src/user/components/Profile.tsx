 
 
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"


export const Profile = () => {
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
          Profile
        </header>

        

        
      </div>
      
    </div>
  )
}
