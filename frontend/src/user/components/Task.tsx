
import { Plus } from "lucide-react"
import { useState } from "react"

const filters = ["All", "Today", "Upcoming", "Overdue", "Delegated"]

export const Task = () => {
  const [activeFilter, setActiveFilter] = useState("All")

  return (
    <div className="space-y-8">

      <header className="flex flex-row justify-between">
        <h1 className="text-xl font-bold">
          Tasks
        </h1>

        <button className="theme-primary flex items-center gap-1 rounded-md p-2 text-xs font-bold">
          <Plus size={14} />
          New Task
        </button>
      </header>

      {/* Task Tabs */}
      <div className="flex w-full gap-2 overflow-x-auto border-b theme-border-1">

        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              relative shrink-0 px-5 py-3 text-sm font-semibold
              transition-colors duration-200
              ${
                activeFilter === filter
                  ? "text-black"
                  : "text-gray-500 hover:text-black"
              }
            `}
          >
            {filter}

            {activeFilter === filter && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-black" />
            )}
          </button>
        ))}

      </div>

    </div>
  )
}
