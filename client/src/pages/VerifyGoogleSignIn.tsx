import api from "@/lib/api";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

function VerifyGoogleSignIn() {
  const navigate = useNavigate();
  const {setUser} = useAuthStore();
  
  useEffect(() => {
    async function verifyGoogleSignIn() {
      try {
        const response = await api.get("/api/auth/me");

        if (response?.data?.user) {
          navigate("/", { replace: true });
          setUser(response?.data?.user);

          return;
        }
        navigate("/login", { replace: true });
      } catch (error) {
        console.error("Verify google sign in error: ", error);
        navigate("/login", { replace: true });
      }
    }
    verifyGoogleSignIn();
  }, [navigate]);
  return (
    <div className="flex flex-col gap-2 items-center justify-center min-h-[60vh] sm:min-h-dvh">
      <Spinner className="size-16" />
      <p className="font-semibold">Verifying google sign in...</p>
    </div>
  );
}

export default VerifyGoogleSignIn;
