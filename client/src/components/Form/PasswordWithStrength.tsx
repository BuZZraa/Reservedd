import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EyeOffIcon, EyeIcon, CheckIcon, XIcon } from "lucide-react";
import type { PasswordWithStrengthType } from "@/types/types";
import { LockIcon } from "lucide-react";

const REQUIREMENTS = [
  { regex: /.{8,}/, text: "At least 8 characters" },
  { regex: /[a-z]/, text: "At least 1 lowercase letter" },
  { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
  { regex: /[0-9]/, text: "At least 1 number" },
  {
    regex: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
    text: "At least 1 special character",
  },
];

function PasswordWithStrength({
  title,
  passwordValue,
  id,
  invalid,
  hideStrength = false,
  ...props
}: PasswordWithStrengthType) {
  const [isVisible, setIsVisible] = useState(false);
  const [showStrength, setShowStrength] = useState(false);

  const toggleVisibility = () => setIsVisible((prevState) => !prevState);

  const strength = REQUIREMENTS.map((req) => ({
    met: req.regex.test(passwordValue),
    text: req.text,
  }));

  const strengthScore = useMemo(() => {
    return strength.filter((req) => req.met).length;
  }, [strength]);

  function getColor(score: number) {
    if (score === 0) return "bg-border";
    if (score <= 1) return "bg-destructive";
    if (score <= 2) return "bg-orange-500 ";
    if (score <= 3) return "bg-amber-500";
    if (score === 4) return "bg-yellow-400";

    return "bg-green-500";
  }

  function getText(score: number) {
    if (score === 0) return "Enter a password";
    if (score <= 2) return "Weak password";
    if (score <= 3) return "Medium password";
    if (score === 4) return "Strong password";

    return "Very strong password";
  }

  function showPasswordStrength() {
    setShowStrength(true);
  }

  function hidePasswordStrength() {
    setShowStrength(false);
  }

  return (
    <div className="w-full space-y-2 transition duration-200">
      <Label htmlFor={id}>
        {title}
        <span className="text-destructive">*</span>
      </Label>
      <InputGroup className="relative mb-3 rounded-md">
        <InputGroupAddon>
          <LockIcon className="size-4" />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type={isVisible ? "text" : "password"}
          placeholder="Password"
          value={passwordValue}
          {...props}
          onFocus={showPasswordStrength}
          onBlur={hidePasswordStrength}
          aria-invalid={invalid}
        />
        <InputGroupAddon align="inline-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleVisibility}
            className="text-muted-foreground hover:bg-transparent hover:cursor-pointer"
          >
            {isVisible ? <EyeOffIcon /> : <EyeIcon />}
            <span className="sr-only">
              {isVisible ? "Hide password" : "Show password"}
            </span>
          </Button>
        </InputGroupAddon>
      </InputGroup>
      {showStrength && !hideStrength &&(
        <>
          <div className="mb-4 flex h-1 w-full gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-full flex-1 rounded-full transition-all duration-500 ease-out",
                  index < strengthScore ? getColor(strengthScore) : "bg-border",
                )}
              />
            ))}
          </div>{" "}
          <p className="text-foreground text-sm font-medium">
            {getText(strengthScore)}. Must contain:
          </p>
          <ul className="mb-4 space-y-1.5">
            {strength.map((req, index) => (
              <li key={index} className="flex items-center gap-2">
                {req.met ? (
                  <CheckIcon className="size-4 text-green-600 dark:text-green-400" />
                ) : (
                  <XIcon className="text-muted-foreground size-4" />
                )}
                <span
                  className={cn(
                    "text-xs",
                    req.met
                      ? "text-green-600 dark:text-green-400"
                      : "text-muted-foreground",
                  )}
                >
                  {req.text}
                  <span className="sr-only">
                    {req.met ? " - Requirement met" : " - Requirement not met"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default PasswordWithStrength;
