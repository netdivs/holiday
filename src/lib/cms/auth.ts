import { cookies } from "next/headers";

const COOKIE_NAME = "qamar_admin_session";

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "qamar-admin";
}

export function adminSessionToken(): string {
  return process.env.ADMIN_SESSION_TOKEN || `qamar::${adminPassword()}`;
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === adminSessionToken();
}

export async function createAdminSession(): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, adminSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
