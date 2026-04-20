"use server";

import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";

export type SettingsFormState = {
  success?: string;
  error?: string;
} | null;

export async function changePassword(
  _prev: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  if (!(await verifySession())) return { error: "Нет доступа" };

  const current = (formData.get("current") as string)?.trim();
  const newPass = (formData.get("new") as string)?.trim();
  const confirm = (formData.get("confirm") as string)?.trim();

  if (!current || !newPass || !confirm) {
    return { error: "Заполните все поля" };
  }

  if (newPass.length < 8) {
    return { error: "Новый пароль должен быть минимум 8 символов" };
  }

  if (newPass !== confirm) {
    return { error: "Пароли не совпадают" };
  }

  // Verify current password
  const stored = await prisma.adminSetting
    .findUnique({ where: { key: "password_hash" } })
    .catch(() => null);

  if (stored) {
    if (!verifyPassword(current, stored.value)) {
      return { error: "Неверный текущий пароль" };
    }
  } else {
    // First time — verify against .env
    if (current !== process.env.ADMIN_PASSWORD) {
      return { error: "Неверный текущий пароль" };
    }
  }

  // Save new hashed password
  const hash = hashPassword(newPass);
  await prisma.adminSetting.upsert({
    where: { key: "password_hash" },
    update: { value: hash },
    create: { key: "password_hash", value: hash },
  });

  return { success: "Пароль успешно изменён" };
}
