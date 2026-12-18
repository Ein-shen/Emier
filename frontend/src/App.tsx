import './index.css'
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { PulseLoader } from 'react-spinners'

import { auth } from './Firebase'

import { Home } from './Landing_page/Home'
import { Login } from './user/Login'
import { Signup } from './user/Signup'
import { Dashboard } from './user/Dashboard'
import { Settings } from './user/components/Settings'
import { Overview } from './user/components/Overview'
import { Task } from './user/components/Task'
import { Support } from './user/components/Support'
import { Profile } from './user/components/Profile'
import { Pending } from './user/components/Pending'
import { Completed } from './user/components/Completed'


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
        className="flex flex-col bg-gray-300 items-center justify-center gap-6 t h-screen"
      >
        <h1 className="font-bold italic theme-text text-xl sm:text-2xl md:text-3xl tracking-wide whitespace-nowrap">
          <span className="text-[#A8D38D]">Emier</span>
        </h1>
        <PulseLoader color="#A8D38D" size={12} margin={4} />
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <Signup />} />

      <Route
        path="/dashboard"
        element={user ? <Dashboard /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="task" element={<Task />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="support" element={<Support />} />
        <Route path="pending" element={<Pending />} />
        <Route path="completed" element={<Completed />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App