
import './index.css'
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { PulseLoader } from 'react-spinners'

import emierLogo from './assets/emier-logo.png'
import { auth } from './Firebase'

import { Home } from './Landing_page/Home'
import { Login } from './user/Login'
import { Signup } from './user/Signup'
import { Dashboard } from './user/Dashboard'

// Dashboard components
import { Settings } from './user/components/Settings'
import { Overview } from './user/components/Overview'
import { Task } from './user/components/Task'
import { Support } from './user/components/Support'
import { Profile } from './user/components/Profile'
import { Pending } from './user/components/Pending'
import { Completed } from './user/components/Completed'

// Task components
import { All } from './user/Task_components/All'
import { Today } from './user/Task_components/Today'
import { Upcoming } from './user/Task_components/Upcoming'
import { Overdue } from './user/Task_components/Overdue'
import { Delegated } from './user/Task_components/Delegated'
import { ViewTask } from './user/Task_components/ViewTask'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen flex-col items-center justify-center gap-4 theme-bg"
      >
        <img
          src={emierLogo}
          alt=""
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
        />

        <PulseLoader color="#A78BFA" size={10} margin={4} />

        <span className="sr-only">Loading Emier</span>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      {/* Signup is accessible even when a Firebase session exists */}
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={user ? <Dashboard /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Navigate to="overview" replace />} />

        {/* Main dashboard pages */}
        <Route path="overview" element={<Overview />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="support" element={<Support />} />
        <Route path="pending" element={<Pending />} />
        <Route path="completed" element={<Completed />} />
        <Route path="viewtask/:taskId" element={<ViewTask />} />
        {/* Task pages */}
        <Route path="task" element={<Task />}>
          <Route index element={<All />} />
          <Route path="today" element={<Today />} />
          <Route path="upcoming" element={<Upcoming />} />
          <Route path="overdue" element={<Overdue />} />
          <Route path="delegated" element={<Delegated />} />
          
        </Route>
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
