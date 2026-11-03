import type { Request } from "express";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  login_attempts: number;
  google_id: string | null;
  password_hash:string
  created_at: Date;
  lock_until: Date;
};


export type AuthenticatedRequest = Request & {
  authUser?: {
    userId: string;
    role: string;
  };
};