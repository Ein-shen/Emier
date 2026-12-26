const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const API_URL = rawUrl.endsWith("/")
  ? rawUrl.slice(0, -1)
  : rawUrl;


//this function calls the cors connecting in the index
const api = {
  get: async (endpoint: string) => {
    const response = await fetch(`${API_URL}/api${endpoint}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return response.json();
  },
};

export default api;