import { useEffect, useState } from "react";
import api from "../../Api";
import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Pending = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch pending tasks from the backend
  const fetchPendingTask = async () => {
    try {
      const response = await api.get("/todos/pending");
      setTasks(response);
    } catch (error) {
      console.error("Failed to get pending tasks:", error);
    } finally {
      // Runs whether the request succeeds or fails
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingTask();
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


  const handleClick = (taskId: number) => {
  navigate(`/dashboard/viewtask/${taskId}`);
  };
  return (
    <div className="space-y-6">
      <header className="font-bold text-xl">
        Pending Task
      </header>

      {/* LOADING */}
      {loading && (
        <div className="py-10 text-center text-sm theme-muted">
          Loading pending...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && tasks.length === 0 && (
       <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <CalendarDays
            className="mx-auto mb-4 text-gray-400"
            size={40}
          />

          <h2 className="text-lg font-semibold">
            No pending tasks
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Create your first task now! Go to the Task page to get started.
          </p>

          <button
            onClick={() => navigate("/dashboard/task")}
            className="mt-5 rounded-lg px-5 py-2 theme-primary font-semibold transition"
          >
            Go to Tasks
          </button>
        </div>
      )}

      {/* DISPLAY TASKS */}
      {!loading && tasks.length > 0 && (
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
              {tasks.map((task) => (
                <tr key={task.id} 
                  onClick={() => handleClick(task.id)}
                  className="bg-white cursor-pointer hover:bg-violet-50 transition">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          task.priority === "High"
                            ? "bg-red-600"
                            : task.priority === "Medium"
                            ? "bg-yellow-500"
                            : task.priority === "Low"
                            ? "bg-green-500"
                            : "bg-gray-400"
                        }`}
                      />

                      <span>{task.text}</span>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    {formatDeadline(task.deadline)}
                  </td>

                  <td className="px-4 py-4">
                    {task.done ? "Completed" : "Pending"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};