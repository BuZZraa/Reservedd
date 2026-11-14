import { pool } from "../lib/db.js";
import { UserRow } from "../types/authtypes.js";
import { LOGIN_LOCK_UNTIL, LOGIN_MAX } from "../data/constants.js";
import { GoogleLinkData } from "../types/googleTypes.js";

export async function registerUser(
  name: string,
  email: string,
  hashedPassword: string,
): Promise<UserRow> {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, role, created_at 
        `,
    [name, email, hashedPassword],
  );

  return result.rows[0];
}

export async function checkUserExists(email: string): Promise<UserRow | null> {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, role, created_at, lock_until, login_attempts 
    FROM users
    WHERE email = $1
        `,
    [email],
  );
  return result.rows[0] ?? null;
}

export async function checkUserExistsById(id: string) {
  const result = await pool.query(
    `
    SELECT id, name, email, role
    FROM users
    WHERE id = $1 
    `,
    [id],
  );

  return result.rows[0];
}

export async function registerFailedAttempts(
  email: string,
  loginAttempts: number,
): Promise<UserRow["lock_until"]> {
  const failedAttempts = loginAttempts + 1;

  const lockUntil =
    failedAttempts >= LOGIN_MAX
      ? new Date(Date.now() + LOGIN_LOCK_UNTIL)
      : null;

  const result = await pool.query(
    `
    UPDATE users
    SET login_attempts = $1,
        lock_until = $2
    WHERE email = $3
    RETURNING lock_until
    `,
    [failedAttempts, lockUntil, email],
  );
  return result.rows[0]?.lock_until;
}

export async function resetLoginAttempts(email: string): Promise<void> {
  await pool.query(
    `
    UPDATE users
    SET login_attempts = $1
    WHERE email = $2
    `,
    [0, email],
  );
}

export async function linkGoogleToExistingUser(
  email: string,
  googleId: string,
): Promise<GoogleLinkData> {
  const result = await pool.query(
    `
    UPDATE users
    SET google_id = $1 
    WHERE email = $2
    RETURNING id, email, role`,
    [googleId, email],
  );
  return result.rows[0];
}

export async function createUserFromGoogle(
  googleId: string,
  name: string,
  email: string,
): Promise<GoogleLinkData> {
  const result = await pool.query(
    `
    INSERT INTO users (google_id, name, email)
    VALUES ($1, $2, $3)`,
    [googleId, name, email],
  );
  return result.rows[0];
}
