import { Link } from "react-router-dom"
import { About } from "./About_Landing"
import { Support_Landing } from "./Support_Landing"
import { Footer } from "./Footer"
// import emierIcon from '../assets/emier-icon.png'
import emierLogo from '../assets/emier-logo.png'

export const Home = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  return (
    <div className="theme-bg theme-text min-h-screen pt-16 ">
      {/* fixed header: stays at the top while the page scrolls */}
      <header className="fixed inset-x-0 top-0 z-40 ">
        <div className="theme-card theme-border flex flex-row  rounded-md theme-active justify-between items-center h-16 border-b">

          <img
            src={emierLogo}
            alt="Emier"
            className="ml-5 h-10 w-auto object-contain"
          />

          
           <nav className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollTo("about")}
                className="cursor-pointer p-2 rounded-md text-xs font-bold transition-colors hover:bg-violet-200 hover:text-violet-800"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => scrollTo("support")}
                className="cursor-pointer p-2 rounded-md text-xs font-bold transition-colors hover:bg-violet-200 hover:text-violet-800"
              >
                Support
              </button>
              <button
                type="button"
                onClick={() => scrollTo("footer")}
                className="cursor-pointer p-2 rounded-md text-xs font-bold transition-colors hover:bg-violet-200 hover:text-violet-800"
              >
                Footer
              </button>
            </nav>
           

          <div className="pr-5">
            <Link
              to="/signup"
              className="theme-primary p-2 rounded-md text-xs font-bold"
            >
              Signup
            </Link>
          </div>
        </div>
      </header>

      <div className="animate-fade-in">
        <div className="theme-bg flex flex-row pt-10">
          <div className="w-full flex flex-col gap-8 p-6">
            <h1 className="font-bold text-xl text-center">
              This is Emier your Deadline management web App Allow you to do your work and reminds you via email for the deadline
            </h1>

            <div className="space-x-4">
              <Link
                to="/login"
                className="theme-primary rounded-md font-bold text-md p-2"
              >
                Log in
              </Link>

              <button
                type="button"
                onClick={() => scrollTo("about")}
                className="theme-active rounded-md font-bold text-md p-2"
              >
                Learn more
              </button>
            </div>
          </div>

          <div className="theme-muted w-full font-bold text-xl text-center">
            You need this for your daily subsity
          </div>
        </div>

        <div className="flex flex-col space-y-12 pb-10 pt-10">
          <About />
          <Support_Landing />
          <Footer />
        </div>
      </div>
    </div>
  )
}