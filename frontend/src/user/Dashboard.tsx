import { Outlet } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
 

export const Dashboard = () => {
  return (
    
    <div className="min-h-screen w-full bg-gray-300 overflow-x-hidden bg-background animate-fade-in animation-delay-100">
      <Navbar />
      <Sidebar />

      <main className="w-full  min-w-0 ml-0 px-4 pt-28 sm:px-6 md:ml-54 md:w-[calc(100%-16rem)] md:px-6 md:pt-16 lg:px-8">
        <div className="w-full ">
          <Outlet />
        </div>
      </main>
    </div>

  )
}