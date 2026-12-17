import { useRef, useState, type ComponentProps } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../Firebase'

export const Signout = ({
  children = 'Sign out',
  ...props
}: ComponentProps<'button'>) => {
  const navigate = useNavigate()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [loading, setLoading] = useState(false)

  const handleSignOut = async () => {
    setLoading(true)
    try {
      await signOut(auth)
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Sign out error:', error)
      setLoading(false)
    }
  }

  return (
    <>
      <button {...props} type="button" onClick={() => dialogRef.current?.showModal()}>
        {children}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="signout-title"
        className="theme-card theme-text theme-border m-auto w-80 max-w-[calc(100vw-2rem)] rounded-2xl border p-5 backdrop:bg-(--overlay-color)"
      >
        <h2 id="signout-title" className="text-lg font-bold">
          Log out?
        </h2>
        <p className="theme-muted mt-2 text-sm">
          Are you sure you want to log out?
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            disabled={loading}
            className="theme-hover rounded-lg px-4 py-2 text-sm font-bold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={loading}
            className="theme-primary rounded-lg px-4 py-2 text-sm font-bold"
          >
            {loading ? 'Logging out...' : 'Log out'}
          </button>
        </div>
      </dialog>
    </>
  )
}