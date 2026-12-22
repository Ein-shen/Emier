 
import { Plus } from "lucide-react"
export const Task = () => {
  return (
    <div>
      <header className="  flex flex-row justify-between  ">

        <h1 className="text-xl text-xl font-bold   ">
           Tasks
        </h1>
       

        <button className="theme-primary p-2 text-xs font-bold rounded-md flex flex-row items-center gap-1">
          <Plus size={14}/>
          New Task
        </button>

      </header>


      <div className="">

      </div>
    </div>
  )
}
