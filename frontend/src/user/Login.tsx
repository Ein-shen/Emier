
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { auth, googleProvider } from "../Firebase";
import { API_URL } from "../Api";
import emierLogo from "../assets/emier-logo.png";

export const Login = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Send Firebase ID token to backend and retrieve PostgreSQL user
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
      throw new Error(data.error || "Failed to retrieve user from PostgreSQL");
    }

    return data;
  };

  // Login using email and password
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Authenticate user with Firebase
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Save or retrieve user from PostgreSQL
      const postgresUser = await saveUserToDatabase(result.user);

      console.log("Logged in user:", postgresUser);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Login using Google
  const handleGoogle = async () => {
    setError("");
    setLoading(true);

    try {
      // Authenticate using Google
      const result = await signInWithPopup(auth, googleProvider);

      // Save or retrieve user from PostgreSQL
      const postgresUser = await saveUserToDatabase(result.user);

      console.log("Google login user:", postgresUser);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google login failed"
      );
    } finally {
      setLoading(false);
    }
  };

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
            {loading ? "Logging in..." : "Login"}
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
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
};
