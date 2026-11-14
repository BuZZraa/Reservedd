import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import type { FormErrorsType, LoginDetailsType } from "@/types/types";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PasswordWithStrength from "@/components/Form/PasswordWithStrength";
import { LoaderCircleIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loginUserSchema } from "@/schemas/loginUserSchema";
import { ZodError } from "zod";
import api from "@/lib/api";
import axios from "axios";

function LoginPage() {
  const [userDetails, setUserDetails] = useState<LoginDetailsType>({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmittingWithGoogle, setIsSubmittingWithGoogle] =
    useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrorsType>([]);
  const emailError = errors.find((error) => error.path === "email");
  const passwordError = errors.find((error) => error.path === "password");
  const navigate = useNavigate();

  function handleTextChange(
    identifier: "email" | "password",
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const text = event.target.value;
    setUserDetails((prevUserDetails) => ({
      ...prevUserDetails,
      [identifier]: text,
    }));
    clearFieldError(identifier);
  }

  function clearFieldError(identifier: "email" | "password") {
    const checkFieldExists = errors.find((error) => error.path === identifier);

    if (checkFieldExists) {
      setErrors((prevErrors) =>
        prevErrors.filter((prevError) => prevError.path !== identifier),
      );
    }
  }

  async function loginUser(event: React.SubmitEvent<HTMLFormElement>) {
    try {
      event.preventDefault();
      setIsSubmitting(true);
      loginUserSchema.parse(userDetails);
      const response = await api.post("/api/auth/login", {
        ...userDetails,
      });
      await new Promise((resolve) => {
        setTimeout(async () => {
          resolve(true);
        }, 5000);
      });
      const { success } = response.data;
      if (success) {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error: ", error);
      if (error instanceof ZodError) {
        const validationErrors = error.issues.map((issue) => ({
          path: issue.path[0]?.toString() ?? "",
          message: issue.message,
        }));
        setErrors(validationErrors);
        return;
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          toast.error(error?.response?.data?.message);
          return;
        } else if (error.response?.status === 401) {
          setErrors([
            {
              path: "email",
              message:
                error?.response?.data?.message || "Invalid email or password.",
            },
            {
              path: "password",
              message:
                error?.response?.data?.message || "Invalid email or password.",
            },
          ]);
        }
      }
      toast.error("Failed to log in. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function loginWithGoogle() {
    try {
      setIsSubmittingWithGoogle(true);
      window.location.href = `${import.meta.env.VITE_API_URL}api/auth/google`;
    } catch (error) {
      console.error("Login with google error: ", error);
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          toast.error(error?.response?.data?.message);
          return;
        }
      }
      toast.error("Failed to log in. Please try again later.");
    } finally {
      setIsSubmittingWithGoogle(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto my-20">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
        <CardDescription>Sign in to your Reservedd account.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={loginUser}>
          <div className="flex flex-col gap-6">
            <div
              className={`w-full space-y-2 ${emailError ? "animate-shake" : ""}`}
            >
              <Label htmlFor="email">
                Email<span className="text-destructive">*</span>
              </Label>
              <InputGroup className="rounded-md">
                <InputGroupAddon>
                  <Mail className="size-4" />
                </InputGroupAddon>
                <InputGroupInput
                  id="email"
                  placeholder="johndoe@gmail.com"
                  value={userDetails?.email}
                  aria-invalid={!!emailError}
                  onChange={(event) => handleTextChange("email", event)}
                />
              </InputGroup>
              {emailError?.path === "email" && (
                <p className="text-destructive text-xs">
                  {emailError?.message}
                </p>
              )}
            </div>
            <div
              className={`w-full space-y-2 ${passwordError ? "animate-shake" : ""}`}
            >
              <PasswordWithStrength
                id="password"
                passwordValue={userDetails?.password}
                title="Password"
                invalid={!!passwordError}
                hideStrength={true}
                onChange={(event) => handleTextChange("password", event)}
              />
              {passwordError?.path === "password" && (
                <p className="text-destructive text-xs">
                  {passwordError?.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-2 text-right">
            <Link
              to="/forgotPassword"
              className="text-sm font-semibold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="mt-4">
            <Button type="submit" className="w-full rounded-md">
              {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
              {isSubmitting ? "Logging in..." : "Log in"}
            </Button>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="flex items-center gap-4">
              <div className="grow border-t border-gray-300" />
              <p className="text-gray-700">Or continue with</p>
              <div className="grow border-t border-gray-300" />
            </div>
            <Button
              className="rounded-md flex items-center justify-center gap-4"
              variant="outline"
              onClick={loginWithGoogle}
              disabled={isSubmitting || isSubmittingWithGoogle}
            >
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
                alt="Google Icon"
                className="size-5"
              />
              <span>Continue with Google</span>
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <div className="text-sm ">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="transition-all duration-200 font-bold hover:underline"
          >
            Create an account
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

export default LoginPage;
