import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../Api";
 
export const ViewTask = () => {
  const { taskId } = useParams();
  const [task, setTask] = useState<any>(null);
  const [loading, setLoading] = useState(true);
 

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/todos/${taskId}`);
        setTask(response);
      } catch (error) {
        console.error("Failed to fetch task:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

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

  if (loading) return <p>Loading task...</p>;

  if (!task) return <p>Task not found.</p>;


  

  return (

     <div className="space-y-8">

      {/* HEADER */}
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold">View tasks</h1>

      </header>
      
    <div>
      <h1>{task.text}</h1>
      <p>{task.description}</p>
      <p>{task.priority}</p>
      <p className="px-4 py-4">
        {formatDeadline(task.deadline)}
      </p>

      <td className="px-4 py-4">
        {new Date(task.created_at).toLocaleDateString("en-PH", {
        timeZone: "Asia/Manila",
         month: "short",
         day: "numeric",
        year: "numeric",
        })}
      </td>
      <p>{task.done ? "Completed" : "Pending"}</p>
    </div>
  </div>
  );
};