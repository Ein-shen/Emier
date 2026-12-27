 import { useState, useEffect } from "react"
import api from "../../Api"


export const Today = () => {

  const [tasks, setTasks] = useState<any[]>([]);

  const fetchTodayTasks = async () => {
    try {
      const response = await api.get("/todos/today");
      setTasks(response);
    } catch (error) {
      console.error("Failed to get today's tasks:", error);
    }
  };

  useEffect(() => {
    fetchTodayTasks();
  }, []);

  // Convert UTC deadline to Philippine Time
  const formatDeadline = (deadline: string) => {
    return new Date(deadline).toLocaleString("en-PH", {
      timeZone: "Asia/Manila",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };
  return (
    <div className="space-y-6">
      <div>
        <header className="font-bold text-md">
          Today Task
        </header>
      </div>

      <div>
        <table className="w-full border-separate border-spacing-x-0 border-spacing-y-1">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left border-b border-gray-300">
                Task
              </th>
              <th className="px-4 py-3 text-left border-b border-gray-300">
                Deadline
              </th>
              <th className="px-4 py-3 text-left border-b border-gray-300">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((tasks) => (
              <tr key={tasks.id} className="bg-white">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        tasks.priority === "High"
                          ? "bg-red-600"
                          : tasks.priority === "Medium"
                          ? "bg-yellow-500"
                          : tasks.priority === "Low"
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}
                    />

                    <span>{tasks.text}</span>
                  </div>
                </td>

                <td className="px-4 py-4">
                  {formatDeadline(tasks.deadline)}
                </td>

                <td className="px-4 py-4">
                  {tasks.done ? "Completed" : "Pending"}
                </td>

                <td>
                  <button className="">

                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
