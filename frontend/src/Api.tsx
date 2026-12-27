
import { auth } from "./Firebase";

// Get the backend URL from .env or use localhost
const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Remove the trailing slash if there is one
export const API_URL = rawUrl.endsWith("/")
  ? rawUrl.slice(0, -1)
  : rawUrl;

// Store all API request functions here
const api = {
  // Send a GET request to the backend
  get: async (endpoint: string) => {

    // Get the currently logged-in Firebase user's ID token
    const token = await auth.currentUser?.getIdToken();

    // Send the request along with the Firebase token
    const response = await fetch(`${API_URL}/api${endpoint}`, {
      method: "GET",
      headers: {
        // Backend uses this token to verify the user's identity
        Authorization: `Bearer ${token}`,
      },
    });

    // Stop if the backend returns an error
    if (!response.ok) throw new Error("API request failed");

    // Convert the response into JavaScript data
    return response.json();
  },
};

// Allow other files to use the API functions
export default api;
