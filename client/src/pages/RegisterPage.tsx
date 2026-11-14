import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { UserIcon, Mail } from "lucide-react";
import { useState } from "react";
import type { FormErrorsType, UserDetailsType } from "@/types/types";
import { registerUserSchema } from "@/schemas/registerUserSchema";
import { ZodError } from "zod";
import { toast } from "sonner";
import PasswordWithStrength from "@/components/Form/PasswordWithStrength";
import api from "@/lib/api";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircleIcon } from "lucide-react";

function RegisterPage() {
  const [userDetails, setUserDetails] = useState<UserDetailsType>({
    fullName: "",
    email: "",
    password: "",
    reenterPassword: "",
    acceptTermsAndConditions: false,
  });
  const [errors, setErrors] = useState<FormErrorsType>([]);
  const fullNameError = errors.find((error) => error.path === "fullName");
  const emailError = errors.find((error) => error.path === "email");
  const passwordError = errors.find((error) => error.path === "password");
  const reenterPasswordError = errors.find(
    (error) => error.path === "reenterPassword",
  );
  const termsAndConditionsError = errors.find(
    (error) => error.path === "acceptTermsAndConditions",
  );
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  async function registerUser(event: React.SubmitEvent<HTMLFormElement>) {
    try {
      event.preventDefault();
      setIsSubmitting(true);
      registerUserSchema.parse(userDetails);

      const response = await api.post("/api/auth/register", {
        ...userDetails,
      });

      const { success, message } = response.data;
      if (success) {
        navigate("/login");
        toast.success(message ?? "Account created successfully.");
      }
    } catch (error) {
      console.error("Register user error: ", error);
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
          toast.error(error.response.data.message);
          return;
        }
      }
      toast.error("Couldn't register user. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleTextChange(
    identifier: "fullName" | "email" | "password" | "reenterPassword",
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const text = event.target.value;
    setUserDetails((prevUserDetails) => ({
      ...prevUserDetails,
      [identifier]: text,
    }));
    clearFieldError(identifier);
  }

  function clearFieldError(
    identifier:
      | "fullName"
      | "email"
      | "password"
      | "reenterPassword"
      | "acceptTermsAndConditions",
  ) {
    const checkFieldExists = errors.find((error) => error.path === identifier);

    if (checkFieldExists) {
      setErrors((prevErrors) =>
        prevErrors.filter((prevError) => prevError.path !== identifier),
      );
    }
  }

  function agreeToTermsAndConditions(checked: boolean) {
    clearFieldError("acceptTermsAndConditions");
    setUserDetails((prevUserDetails) => ({
      ...prevUserDetails,
      acceptTermsAndConditions: checked ?? false,
    }));
  }

  return (
    <Card className="w-full max-w-md mx-auto my-20">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Join Reservedd and start booking events.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={registerUser}>
          <div className="flex flex-col gap-6">
            <div
              className={`w-full space-y-2 ${fullNameError ? "animate-shake" : ""}`}
            >
              <Label htmlFor="fullName">
                Full Name<span className="text-destructive">*</span>
              </Label>
              <InputGroup className="rounded-md">
                <InputGroupAddon>
                  <UserIcon className="size-4" />
                </InputGroupAddon>
                <InputGroupInput
                  id="fullName"
                  placeholder="John Doe"
                  value={userDetails?.fullName}
                  aria-invalid={!!fullNameError}
                  onChange={(event) => handleTextChange("fullName", event)}
                  disabled={isSubmitting}
                />
              </InputGroup>
              {fullNameError?.path === "fullName" && (
                <p className="text-destructive text-xs">
                  {fullNameError?.message}
                </p>
              )}
            </div>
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
                  disabled={isSubmitting}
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
                onChange={(event) => handleTextChange("password", event)}
                invalid={!!passwordError}
                disabled={isSubmitting}
              />
              {passwordError?.path === "password" && (
                <p className="text-destructive text-xs">
                  {passwordError?.message}
                </p>
              )}
            </div>
            <div
              className={`w-full space-y-2 ${reenterPasswordError ? "animate-shake" : ""}`}
            >
              <PasswordWithStrength
                id="reenterPassword"
                passwordValue={userDetails?.reenterPassword}
                title="Confirm Password"
                onChange={(event) => handleTextChange("reenterPassword", event)}
                invalid={!!reenterPasswordError}
                disabled={isSubmitting}
              />
              {reenterPasswordError?.path === "reenterPassword" && (
                <p className="text-destructive text-xs">
                  {reenterPasswordError?.message}
                </p>
              )}
            </div>
            <div
              className={`flex items-start gap-2 ${termsAndConditionsError ? "animate-shake" : ""}`}
            >
              <Checkbox
                id="termsAndConditions"
                checked={userDetails?.acceptTermsAndConditions}
                aria-invalid={!!termsAndConditionsError}
                className="hover:cursor-pointer"
                onCheckedChange={(checked) =>
                  agreeToTermsAndConditions(checked)
                }
                disabled={isSubmitting}
              />
              <div className="grid gap-2">
                <Label
                  htmlFor="termsAndConditions"
                  className="leading-4 hover:cursor-pointer"
                >
                  Accept terms and conditions
                </Label>
                <p className="text-muted-foreground text-xs">
                  By clicking this checkbox, you agree to the terms and
                  conditions.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button
              type="submit"
              className="w-full rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
              {isSubmitting ? "Creating account..." : "Create account"}
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <div className="text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="transition-all duration-200 font-bold hover:underline"
          >
            Login
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

export default RegisterPage;
