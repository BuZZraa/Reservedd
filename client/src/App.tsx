import { createBrowserRouter, redirect, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage";
import RootLayout from "./components/root/RootLayout";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ErrorPage from "./pages/ErrorPage";
import VerifyGoogleSignIn from "./pages/VerifyGoogleSignIn";
import api from "./lib/api";
import { useAuthStore } from "./store/authStore";
import axios from "axios";
import { toast } from "sonner";

async function verifyLoginLoader() {
  try {
    const { data } = await api.get("/api/auth/me");
    useAuthStore.getState().setUser(data.user); // outside React, use getState()
    return data.user;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 401) useAuthStore.getState().setUser(null);

      if (err.response?.status === 429)
        toast.error("Too many requests. Please try again later.");
    }
  }
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: verifyLoginLoader,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "verifyAuth",
        element: <VerifyGoogleSignIn />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
