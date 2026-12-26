import { useState, type FormEvent } from 'react'
import { Plus, X, CalendarDays } from 'lucide-react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'

const filters = [
  { label: 'All', path: '/dashboard/task' },
  { label: 'Today', path: '/dashboard/task/today' },
  { label: 'Upcoming', path: '/dashboard/task/upcoming' },
  { label: 'Overdue', path: '/dashboard/task/overdue' },
  { label: 'Delegated', path: '/dashboard/task/delegated' },
]

const inputClass =
  'w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'
const labelClass = 'block space-y-2 text-sm font-semibold text-gray-700  '

export const Task = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [showNewTask, setShowNewTask] = useState(false)
  const [priority, setPriority] = useState('Medium')
  const [saving, setSaving] = useState(false)

  const closeModal = () => {
    setShowNewTask(false)
    setPriority('Medium')
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const data = new FormData(e.currentTarget)
    data.set('priority', priority)
    data.set('deadline', new Date(String(data.get('deadline'))).toISOString())

    setSaving(true)
    try {
      const res = await fetch('http://localhost:3000/api/todos', {
        method: 'POST',
        body: data,
      })
      const result = await res.json()
      if (!res.ok) return alert(result.error)
      if (!result.emailSent) alert('Task saved, but the email failed')
      closeModal()
    } catch {
      alert('Cannot reach the server')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Tasks</h1>
        <button
          onClick={() => setShowNewTask(true)}
          className="theme-primary flex items-center gap-1 rounded-md p-2 text-xs font-bold"
        >
          <Plus size={14} />
          New Task
        </button>
      </header>

      {/* Task Tabs */}
      <div className="flex w-full gap-2 overflow-x-auto border-b theme-border-1">
        {filters.map((filter) => {
          const isActive = location.pathname === filter.path
          return (
            <button
              key={filter.label}
              onClick={() => navigate(filter.path)}
              className={`relative shrink-0 px-5 py-3 text-sm font-semibold ${
                isActive ? 'text-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              {filter.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-black" />
              )}
            </button>
          )
        })}
      </div>

      <Outlet />

      {/* New Task Modal */}
      {showNewTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Create New Task</h2>
              <button type="button" onClick={closeModal} className="rounded-lg p-2 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className={labelClass}>
                Task Title
                <input name="text" required placeholder="Enter task title..." className={inputClass} />
              </label>

              <label className={labelClass}>
                Description
                <textarea name="description" rows={3} placeholder="Describe your task..." className={inputClass} />
              </label>

             <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Urgency</label>
              <div className="grid grid-cols-3 gap-3">
                {["High", "Medium", "Low"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPriority(item)}
                    className={`flex items-center justify-center rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      priority === item
                        ? item === "High"
                          ? "border-red-500 bg-red-50 text-red-700"
                          : item === "Medium"
                          ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                          : "border-green-500 bg-green-50 text-green-700"
                        : item === "High"
                        ? "border-red-200 text-red-600"
                        : item === "Medium"
                        ? "border-yellow-200 text-yellow-600"
                        : "border-green-200 text-green-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

              <label className={labelClass}>
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} /> Due Date and Time
                </span>
                <input name="deadline" type="datetime-local" required className={inputClass} />
              </label>

              <label className={labelClass}>
                Your Email
                <input name="email" type="email" required className={inputClass} />
              </label>

             <label className={labelClass}>
                CC Emails (1–10)
                <input
                  name="cc"
                  required
                  placeholder="a@gmail.com, b@gmail.com"
                  className={inputClass}
                />
              </label>

              <label className="border cursor-pointer border-gray-200  p-2 rounded-md block space-y-2 text-sm font-semibold text-gray-700">
                Select a file.
                <input
                  name="pdf"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="block w-full text-sm cursor-pointer"
                />
              </label>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
                >
                  Cancel
                </button>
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