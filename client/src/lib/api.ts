import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_URL;

if (!apiBaseUrl) {
  throw new Error("Vite api url is missing.");
}

function getCookie(name: string): string {
  const prefix = `${name}=`;
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : "";
}

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const method = (config.method || "get").toUpperCase();
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    const csrfToken = getCookie("csrfToken");
    if (csrfToken) {
      config.headers = config.headers || {};
      config.headers["x-csrf-token"] = csrfToken;
    }
  }

  return config;
});

let refreshPromise: Promise<unknown> | null = null;

// Refresh token after access token expires
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        // If a refresh is already running, reuse it instead of starting another
        if (!refreshPromise) {
          refreshPromise = api.post("/api/auth/refresh").finally(() => {
            refreshPromise = null;
          });
        }
        await refreshPromise;

        return api(originalRequest);
      } catch {
        return Promise.reject(error); // the loader decides what to do
      }
    }

    return Promise.reject(error);
  },
);

export default api;
