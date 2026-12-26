import { useEffect, useState } from "react";
import api from "../../Api";

export const All = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  const fetchAllTask = async () => {
    try {
      const response = await api.get("/todos");

      setTasks(response);

    } catch (error) {
      console.error("Failed to get tasks:", error);
    }
  };

  useEffect(() => {
    fetchAllTask();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <header className="font-bold text-md">
          All Task
        </header>
      </div>

     <div>
      <table className="w-full border-separate border-spacing-y-3">
        <thead>
          <tr>
            <th className="px-4 py-3 text-left">Task</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="bg-white">
              <td className="px-4 py-4">{task.text}</td>
              <td className="px-4 py-4">
                {task.done ? "Completed" : "Pending"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};