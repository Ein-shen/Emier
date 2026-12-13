import './index.css'
import { Routes, Route } from 'react-router-dom'

import { Home } from './Landing_page/Home'
import { Login } from './user/Login'
import { Signup } from './user/Signup'
import { Dashboard } from './user/Dashboard'
import { Settings } from './user/components/Settings'
import { Overview } from './user/components/Overview'
import { Task } from './user/components/Task'
import { Support } from './user/components/Support'
import { Profile } from './user/components/Profile'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="/dashboard/settings" element={<Settings />} />
        <Route path="/dashboard/support" element={<Support />} />
         <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/overview" element={<Overview />} />
        <Route path="/dashboard/task" element={<Task />} />
      </Route>
    </Routes>
  )
}

export default App