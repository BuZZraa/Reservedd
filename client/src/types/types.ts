import type { ComponentProps } from "react";

export type UserDetailsType = {
  fullName: string;
  email: string;
  password: string;
  reenterPassword: string;
  acceptTermsAndConditions: boolean;
};

export type LoginDetailsType = {
  email: string;
  password: string;
};

export type FormErrorsType = {
  path: string;
  message: string;
}[];

export type PasswordWithStrengthType = {
  passwordValue: string;
  title: string;
  id: string;
  invalid: boolean;
  hideStrength?: boolean;
} & Omit<ComponentProps<"input">, "value" | "id">;
