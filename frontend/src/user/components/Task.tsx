
import { useState, useEffect, type FormEvent } from 'react'
import { Plus, X, CalendarDays } from 'lucide-react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import api from '../../Api'

// Task navigation filters
const filters = [
  { label: 'All', path: '/dashboard/task' },
  { label: 'Today', path: '/dashboard/task/today' },
  { label: 'Upcoming', path: '/dashboard/task/upcoming' },
  { label: 'Overdue', path: '/dashboard/task/overdue' },
  { label: 'Delegated', path: '/dashboard/task/delegated' },
]

// Reusable styles for form inputs
const inputClass =
  'w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

// Reusable styles for form labels
const labelClass =
  'block space-y-2 text-sm font-semibold text-gray-700'

export const Task = () => {
  const navigate = useNavigate()
  const location = useLocation()

  // Controls whether the New Task modal is visible
  const [showNewTask, setShowNewTask] = useState(false)

  // Stores the selected task priority
  const [priority, setPriority] = useState('Medium')

  // Controls the submit button while saving a task
  const [saving, setSaving] = useState(false)

  // Tracks whether tasks are currently being fetched
  const [loading, setLoading] = useState(true)

  // Tracks whether the logged-in user has any tasks
  const [hasTasks, setHasTasks] = useState(false)

  // Fetch the logged-in user's tasks when the component loads
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Start the loading state
        setLoading(true)

        // Request all tasks from the authenticated backend endpoint
        const result = await api.get('/todos')

        // Check if the user has at least one task
        setHasTasks(result.length > 0)

      } catch (error) {
        // Log an error if the backend request fails
        console.error('Failed to fetch tasks:', error)

      } finally {
        // Stop loading whether the request succeeds or fails
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Close the modal and reset the priority to Medium
  const closeModal = () => {
    setShowNewTask(false)
    setPriority('Medium')
  }

  // Handle the creation of a new task
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Collect all form inputs, including the uploaded file
    const data = new FormData(e.currentTarget)

    // Add the selected priority to the form data
    data.set('priority', priority)

    // Convert the selected deadline into an ISO date
    data.set(
      'deadline',
      new Date(String(data.get('deadline'))).toISOString()
    )

    // Prevent multiple submissions while saving
    setSaving(true)

    try {
      // Send the new task to the backend with Firebase authentication
      const result = await api.post('/todos', data)

      // The user now has at least one task
      setHasTasks(true)

      // Check whether the email notification was sent successfully
      if (!result.emailSent) {
        alert('Task saved, but the email failed')
      }

      // Close the modal after successful creation
      closeModal()

    } catch (error) {
      // Display an error if the task could not be created
      console.error('Failed to create task:', error)

      alert(
        error instanceof Error
          ? error.message
          : 'Cannot create task'
      )

    } finally {
      // Allow the user to submit another task
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Tasks</h1>

        {/* Opens the New Task modal */}
        <button
          onClick={() => setShowNewTask(true)}
          className="theme-primary flex items-center gap-1 rounded-md p-2 text-xs font-bold"
        >
          <Plus size={14} />
          New Task
        </button>
      </header>

      {/* LOADING STATE */}
      {loading && (
        <div className="py-10 text-center text-sm theme-muted">
          Loading tasks...
        </div>
      )}

      {/* NO DATA: Display when the user has zero tasks */}
      {!loading && !hasTasks && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">

          <CalendarDays
            className="mx-auto mb-4 text-gray-400"
            size={40}
          />

          <h2 className="text-lg font-semibold">
            No task yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Create your first task and start organizing your work.
          </p>

          {/* Opens the same modal used by the New Task button */}
          <button
            onClick={() => setShowNewTask(true)}
            className="mt-5 rounded-lg theme-muted px-4 py-2 theme-primary         font-bold"
          >
            Let's get started!
          </button>
        </div>
      )}

      {/* HAS DATA: Display filters and selected task page */}
      {!loading && hasTasks && (
        <>
          {/* Task Navigation Filters */}
          <div className="flex w-full gap-2 overflow-x-auto border-b theme-border-1">

            {filters.map((filter) => {

              // Check whether the current URL matches this filter
              const isActive = location.pathname === filter.path

              return (
                <button
                  key={filter.label}
                  onClick={() => navigate(filter.path)}
                  className={`relative shrink-0 px-5 py-3 text-sm font-semibold ${
                    isActive
                      ? 'text-black'
                      : 'text-gray-500 hover:text-black'
                  }`}
                >
                  {filter.label}

                  {/* Underline the currently selected filter */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-black" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Displays All, Today, Upcoming, Overdue, or Delegated */}
          <Outlet />
        </>
      )}

      {/* NEW TASK MODAL */}
      {showNewTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between ">

              <h2 className="text-xl font-bold text-gray-900 ">
                Create Task
              </h2>

              {/* Closes the modal */}
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            {/* Task Creation Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* TASK TITLE */}
              <label className={labelClass}>
                Task Title

                <input
                  name="text"
                  required
                  placeholder="Enter task title..."
                  className={inputClass}
                />
              </label>

              {/* TASK DESCRIPTION */}
              <label className={labelClass}>
                Description

                <textarea
                  name="description"
                  rows={3}
                  placeholder="Describe your task..."
                  className={inputClass}
                />
              </label>

              {/* TASK PRIORITY */}
              <div className="space-y-2">

                <label className="block text-sm font-semibold text-gray-700">
                  Urgency
                </label>

                <div className="grid grid-cols-3 gap-3">

                  {/* Generate the High, Medium, and Low priority buttons */}
                  {['High', 'Medium', 'Low'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPriority(item)}
                      className={`flex items-center justify-center rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                        priority === item
                          ? item === 'High'
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : item === 'Medium'
                              ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                              : 'border-green-500 bg-green-50 text-green-700'
                          : item === 'High'
                            ? 'border-red-200 text-red-600'
                            : item === 'Medium'
                              ? 'border-yellow-200 text-yellow-600'
                              : 'border-green-200 text-green-600'
                      }`}
                    >
                      {item}
                    </button>
                  ))}

                </div>
              </div>

              {/* TASK DEADLINE */}
              <label className={labelClass}>

                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  Due Date and Time
                </span>

                <input
                  name="deadline"
                  type="datetime-local"
                  required
                  className={inputClass}
                />
              </label>

              {/* USER EMAIL */}
              <label className={labelClass}>
                Your Email

                <input
                  name="email"
                  type="email"
                  required
                  className={inputClass}
                />
              </label>

              {/* CC EMAILS */}
              <label className={labelClass}>
                CC Emails (1–10)

                <input
                  name="cc"
                  required
                  placeholder="a@gmail.com, b@gmail.com"
                  className={inputClass}
                />
              </label>

              {/* FILE UPLOAD */}
              <label className="border cursor-pointer border-gray-200 p-2 rounded-md block space-y-2 text-sm font-semibold text-gray-700">

                Select a file.

                <input
                  name="pdf"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="block w-full text-sm cursor-pointer"
                />
              </label>

              {/* FORM ACTION BUTTONS */}
              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                {/* Cancel task creation */}
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
                >
                  Cancel
                </button>

                {/* Submit the task */}
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Create Task'}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
