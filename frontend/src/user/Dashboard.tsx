
import { Outlet } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'

export const Dashboard = () => {
  return (
    <div
      className="
        box-border grid min-h-screen w-full
        grid-cols-[3.5rem_1fr] grid-rows-[auto_1fr]
        gap-3 bg-[#F1ECF8] p-2
        sm:gap-4 sm:p-4
        lg:grid-cols-[14rem_1fr] lg:gap-5 lg:p-5
        animate-fade-in animation-delay-100
      "
    >
      {/* Left Sidebar */}
      <div className="row-span-2">
        <div className="sticky top-2 z-50 h-[calc(100vh-1rem)] sm:top-4 sm:h-[calc(100vh-2rem)] lg:top-5 lg:h-[calc(100vh-2.5rem)]">
          <Sidebar />
        </div>
      </div>

      {/* Top Navbar */}
      <header className="sticky top-2 z-40 sm:top-4 lg:top-5">
        <Navbar />
      </header>

      {/* Main Content */}
      <main
        className="
          min-w-0 rounded-xl bg-white p-3
          sm:rounded-2xl sm:p-5
          lg:rounded-3xl lg:p-6
          xl:p-8
        "
      >
        <div className="mx-auto w-full min-w-0 max-w-[1600px]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
