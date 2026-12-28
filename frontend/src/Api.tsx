
import { auth } from "./Firebase";

// Get the backend URL from .env or use localhost
const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Remove the trailing slash if there is one
export const API_URL = rawUrl.endsWith("/")
  ? rawUrl.slice(0, -1)
  : rawUrl;

// Get the Firebase token of the currently logged-in user
const getToken = async () => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("You must be logged in");
  }

  return await user.getIdToken();
};

// Store all API request functions here
const api = {
  // Send a GET request
  get: async (endpoint: string) => {
    const token = await getToken();

    const response = await fetch(`${API_URL}/api${endpoint}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return response.json();
  },

  // Send a POST request, including file uploads
  post: async (endpoint: string, data: FormData | object) => {
    const token = await getToken();

    // Check if the data contains a file upload
    const isFormData = data instanceof FormData;

    const response = await fetch(`${API_URL}/api${endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,

        // Let the browser set the Content-Type for FormData
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
      },

      // Send FormData directly or convert normal objects to JSON
      body: isFormData ? data : JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return response.json();
  },
};

// Allow other files to use the API functions
export default api;
