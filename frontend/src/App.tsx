import './index.css'
import { Routes, Route } from 'react-router-dom'

import { Home } from './Landing_page/Home'
import { Login } from './user/Login'
import { Signup } from './user/Signup'
import { Dashboard } from './user/Dashboard'

 

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />


      <Route path="/dashboard" element={<Dashboard />}>

      </Route>
    </Routes>
  )
}

export default App