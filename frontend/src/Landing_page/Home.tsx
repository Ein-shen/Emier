import { Link } from "react-router-dom"
import { About } from "./About_Landing"
import { Support_Landing } from "./Support_Landing"
import { Footer } from "./Footer"

export const Home = () => {
    const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" })
  }
  
  return (
    <div className="animate-fade-in">
      {/* Sticky header so the buttons are always at the top */}
      <header className="sticky top-0 z-40">
        <div className="flex flex-row justify-between items-center h-16 border-b border-black bg-green-300">
          <h1 className="px-6 font-bold text-lg">Boomier</h1>

          <nav className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollTo("about")}
              className="p-2 rounded-md text-xs font-bold hover:bg-green-400"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollTo("support")}
              className="p-2 rounded-md text-xs font-bold hover:bg-green-400"
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => scrollTo("footer")}
              className="p-2 rounded-md text-xs font-bold hover:bg-green-400"
            >
              Footer
            </button>
          </nav>

          <div className="pr-5">
            <Link
              to="/signup"
              className="p-2 border rounded-md text-xs font-bold"
            >
              Signup
            </Link>
          </div>
        </div>
      </header>

      <div className="flex flex-row bg-gray-300 pt-10">
        <div className="w-full flex flex-col gap-8 p-6">
          <h1 className="font-bold text-xl text-center">
            This is Emier your Deadline management web App Allow you to do your work and reminds you via email for the deadline
          </h1>

          <div className="space-x-4">
            <Link
              to="/login"
              className="border-2 rounded-md font-bold text-md p-2"
            >
              Log in
            </Link>

            <button
              type="button"
              onClick={() => scrollTo("about")}
              className="border-2 rounded-md font-bold text-md p-2"
            >
              Learn more
            </button>
          </div>
        </div>

        <div className="w-full font-bold text-xl text-center">
          You need this for your daily subsity
        </div>
      </div>

      <div className="flex flex-col space-y-12 pb-10 pt-10">
        <About />
        <Support_Landing />
        <Footer />
      </div>
    </div>
  )
}
