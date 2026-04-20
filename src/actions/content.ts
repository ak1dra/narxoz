"use server";

import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export type ContentFormState = {
  success?: string;
  error?: string;
} | null;

export async function updateContent(
  _prev: ContentFormState,
  formData: FormData
): Promise<ContentFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    const id = formData.get("id") as string;
    const value = formData.get("value") as string;

    if (!id) return { error: "ID не указан" };

    await prisma.pageContent.update({
      where: { id },
      data: { value },
    });

    revalidatePath("/");
    revalidatePath("/teachers");
    revalidatePath("/admissions");
    revalidatePath("/contacts");
    revalidatePath("/admin/content");
    return { success: "Контент обновлён" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при обновлении" };
  }
}

export async function createContent(
  _prev: ContentFormState,
  formData: FormData
): Promise<ContentFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    const key = formData.get("key") as string;
    const value = formData.get("value") as string;

    if (!key || !value) return { error: "Заполните ключ и значение" };

    await prisma.pageContent.create({ data: { key, value } });

    revalidatePath("/");
    revalidatePath("/teachers");
    revalidatePath("/admissions");
    revalidatePath("/contacts");
    revalidatePath("/admin/content");
    return { success: "Блок добавлен" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при создании" };
  }
}

export async function deleteContent(id: string): Promise<ContentFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    await prisma.pageContent.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/teachers");
    revalidatePath("/admissions");
    revalidatePath("/contacts");
    revalidatePath("/admin/content");
    return { success: "Блок удалён" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при удалении" };
  }
}
