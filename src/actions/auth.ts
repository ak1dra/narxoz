"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  signToken,
  setSessionCookie,
  deleteSessionCookie,
} from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

async function checkPassword(password: string): Promise<boolean> {
  // First try hashed password from DB
  const stored = await prisma.adminSetting
    .findUnique({ where: { key: "password_hash" } })
    .catch(() => null);

  if (stored) {
    return verifyPassword(password, stored.value);
  }

  // Fallback to .env (for initial setup)
  return password === process.env.ADMIN_PASSWORD;
}

export async function login(
  _prev: { error?: string } | null,
  formData: FormData
) {
  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { allowed, retryAfterSeconds } = checkRateLimit(ip);

  if (!allowed) {
    const minutes = Math.ceil(retryAfterSeconds / 60);
    return {
      error: `Слишком много попыток. Попробуйте через ${minutes} мин.`,
    };
  }

  const password = formData.get("password") as string;

  if (!(await checkPassword(password))) {
    return { error: "Неверный пароль" };
  }

  const token = await signToken();
  await setSessionCookie(token);

  redirect("/admin");
}

export async function logout() {
  await deleteSessionCookie();
  redirect("/admin/login");
}
