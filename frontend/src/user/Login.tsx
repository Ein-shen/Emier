import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../Firebase'
import emierLogo from '../assets/emier-logo.png'

export const Login = () => {

  const [password, setPassword] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [error, setError] = useState<string>('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleGoogle = async () => {
    setError('')
    try {
      await signInWithPopup(auth, googleProvider)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="relative min-h-screen theme-active flex items-center justify-center overflow-y-auto py-8 px-4">

      <div className="relative z-10 bg-white backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md">

        <div className="flex flex-col items-center gap-2 mb-4 sm:mb-6">
          <img
            src={emierLogo}
            alt="Emier Logo"
            className="h-12 sm:h-14 w-auto object-contain"
          />
           
        </div>

        <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
          Login now
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:gap-4"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="theme-primary theme-hover py-2 rounded-lg text-white text-sm sm:text-base"
          >
            Login
          </button>

        </form>

        <div className="flex items-center my-3 sm:my-4">
          <hr className="flex-1" />
          <span className="mx-3 text-gray-400 text-xs sm:text-sm">or</span>
          <hr className="flex-1" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          className="w-full border hover:bg-white/20 py-2 rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          <img
            src="https://www.google.com/favicon.ico"
            className="w-4 h-4 sm:w-5 sm:h-5"
            alt="Google"
          />
          Continue with Google
        </button>

        <p className="text-center text-xs sm:text-sm mt-4">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}