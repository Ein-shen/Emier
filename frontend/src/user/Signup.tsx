
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";

import { auth } from "../Firebase";
import { API_URL } from "../Api";
import emierLogo from "../assets/emier-logo.png";

const googleProvider = new GoogleAuthProvider();

// Ask Google to display the account selection screen
googleProvider.setCustomParameters({
  prompt: "select_account",
});

// Prevent double slashes in API endpoints
const baseUrl = API_URL.endsWith("/")
  ? API_URL.slice(0, -1)
  : API_URL;

// Sync Firebase user with PostgreSQL
const syncUserToBackend = async (
  firebaseUser: { getIdToken: () => Promise<string> }
) => {
  const token = await firebaseUser.getIdToken();

  const response = await fetch(`${baseUrl}/api/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      idToken: token,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to sync user with server");
  }

  return data;
};

export const Signup = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  // Email and password signup
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const postgresUser = await syncUserToBackend(result.user);

      console.log("Registered user:", postgresUser);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Email signup error:", error);

      setError(
        error instanceof Error ? error.message : "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Google signup
  const handleGoogle = async () => {
    setLoading(true);
    setError(null);

    try {
      // Open Google account selection
      const result = await signInWithPopup(auth, googleProvider);

      // Sync selected Google account with PostgreSQL
      const postgresUser = await syncUserToBackend(result.user);

      console.log("Registered Google user:", postgresUser);

      // Navigate after successful synchronization
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Google signup error:", error);

      setError(
        error instanceof Error ? error.message : "Google signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative theme-active min-h-screen flex items-center justify-center overflow-y-auto py-8 px-4">
      <div className="relative z-10 bg-white backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center gap-2 mb-4 sm:mb-6">
          <img
            src={emierLogo}
            alt="Emier Logo"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
          Create an account
        </h1>

        {/* Error */}
        {error && (
          <p
            className="text-red-500 text-sm text-center"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Email and Password Signup */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:gap-4"
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="theme-primary py-2 rounded-lg text-white text-sm sm:text-base disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Signup"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-3 sm:my-4">
          <hr className="flex-1" />
          <span className="mx-3 text-gray-300 text-xs sm:text-sm">
            or
          </span>
          <hr className="flex-1" />
        </div>

        {/* Google Signup */}
        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full border hover:bg-white/20 py-2 rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50"
        >
          <img
            src="https://www.google.com/favicon.ico"
            className="w-4 h-4 sm:w-5 sm:h-5"
            alt="Google"
          />

          {loading ? "Please wait..." : "Continue with Google"}
        </button>

        {/* Login */}
        <p className="text-center text-xs sm:text-sm mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 hover:underline"
          >
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
