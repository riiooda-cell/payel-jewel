import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { dbHelpers, User } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "payel_jewel_secret_key_2026_premium";

export interface TokenPayload {
  userId: string;
  email: string;
  role: "customer" | "admin";
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (err) {
    return null;
  }
}

export async function getAuthenticatedUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("pj_auth_token")?.value;

  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  const user = dbHelpers.getUserById(payload.userId);
  if (!user) return null;

  // Do not expose password hash
  const { passwordHash, ...safeUser } = user;
  return safeUser as unknown as User;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const user = await getAuthenticatedUser();
  return user?.role === "admin";
}
