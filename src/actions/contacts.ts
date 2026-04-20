"use server";

import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export type ContactFormState = {
  success?: string;
  error?: string;
} | null;

function invalidate() {
  revalidatePath("/");
  revalidatePath("/contacts");
  revalidatePath("/admin/contacts");
}

export async function createContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  try {
    const type = formData.get("type") as string;
    const value = formData.get("value") as string;
    const label = formData.get("label") as string;

    if (!(await verifySession())) return { error: "Нет доступа" };

    if (!type || !value) {
      return { error: "Заполните тип и значение" };
    }

    await prisma.contact.create({
      data: { type, value, label: label || null },
    });

    invalidate();
    return { success: "Контакт добавлен" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при создании контакта" };
  }
}

export async function updateContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  try {
    const id = formData.get("id") as string;
    const type = formData.get("type") as string;
    const value = formData.get("value") as string;
    const label = formData.get("label") as string;

    if (!(await verifySession())) return { error: "Нет доступа" };

    if (!id || !type || !value) {
      return { error: "Заполните тип и значение" };
    }

    await prisma.contact.update({
      where: { id },
      data: { type, value, label: label || null },
    });

    invalidate();
    return { success: "Контакт обновлен" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при обновлении" };
  }
}

export async function deleteContact(id: string): Promise<ContactFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    await prisma.contact.delete({ where: { id } });
    invalidate();
    return { success: "Контакт удален" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при удалении" };
  }
}
