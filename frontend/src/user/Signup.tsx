
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { auth, googleProvider } from "../Firebase";
import { API_URL } from "../Api";
import emierLogo from "../assets/emier-logo.png";

export const Signup = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Send Firebase ID token to backend and save user in PostgreSQL
  const saveUserToDatabase = async (user: { getIdToken: () => Promise<string> }) => {
    const idToken = await user.getIdToken();

    const response = await fetch(`${API_URL}/api/auth/google`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to save user to PostgreSQL");
    }

    return data;
  };

  // Signup using email and password
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // Create Firebase account
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Save user in PostgreSQL
      const postgresUser = await saveUserToDatabase(result.user);

      console.log("Registered user:", postgresUser);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Signup using Google
  const handleGoogle = async () => {
    setError(null);
    setLoading(true);

    try {
      // Sign in with Google
      const result = await signInWithPopup(auth, googleProvider);

      // Save user in PostgreSQL
      const postgresUser = await saveUserToDatabase(result.user);

      console.log("Registered Google user:", postgresUser);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative theme-active min-h-screen flex items-center justify-center overflow-y-auto py-8 px-4">
      <div className="relative z-10 bg-white backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md">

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

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="autofill-fix border bg-transparent rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {error && (
            <p className="text-red-500 text-sm text-center" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="theme-primary py-2 rounded-lg text-white text-sm sm:text-base disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Signup"}
          </button>
        </form>

        <div className="flex items-center my-3 sm:my-4">
          <hr className="flex-1" />
          <span className="mx-3 text-gray-300 text-xs sm:text-sm">or</span>
          <hr className="flex-1" />
        </div>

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

        <p className="text-center text-xs sm:text-sm mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
};
