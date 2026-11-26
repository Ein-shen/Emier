
import {  useNavigate } from "react-router-dom"

export const Sidebar = () => {

  const navigate = useNavigate()
  return (
    <div className="fixed w-54  top-16 left-0 border-r border-gray-300 flex flex-col ">

      <div className="p-4 items-center bg-green-200 h-[calc(100vh-4rem)] px-4 pt-10   ">


        <div className="flex flex-col gap-3 items-center justify-center w-ful ">
          <button 
            onClick={() => navigate('/dashboard/overview')}
            className="border border-1 rounded-md font-bold theme-hover bg-green-300 hover:black/20 text-md w-full text-left py-2 px-5">
            Overiew
          </button>

          <button 
           onClick={() => navigate('/dashboard/task')}
           className="border w-full border-1 theme-hover bg-green-300 hover:black/20 rounded-md font-bold text-left text-md items-center py-2 px-5">
           Task
          </button>
        </div>

      </div>
    </div>
  )
}