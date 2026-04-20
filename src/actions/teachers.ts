"use server";

import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir, unlink } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export type TeacherFormState = {
  success?: string;
  error?: string;
} | null;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

function validatePhoto(photo: File): string | null {
  if (!ALLOWED_TYPES.includes(photo.type)) {
    return "Допустимые форматы: JPG, PNG, WebP";
  }
  if (photo.size > MAX_SIZE) {
    return "Максимальный размер файла — 5 МБ";
  }
  return null;
}

async function savePhoto(photo: File): Promise<string> {
  const imagesDir = join(process.cwd(), "public", "images");
  if (!existsSync(imagesDir)) {
    await mkdir(imagesDir, { recursive: true });
  }
  const extMap: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const ext = extMap[photo.type] ?? "jpg";
  const filename = `teacher_${Date.now()}.${ext}`;
  const filepath = join(imagesDir, filename);
  const buffer = Buffer.from(await photo.arrayBuffer());
  await writeFile(filepath, buffer);
  return `/images/${filename}`;
}

function invalidate() {
  revalidatePath("/teachers");
  revalidatePath("/admin/teachers");
  revalidatePath("/");
}

export async function createTeacher(
  _prev: TeacherFormState,
  formData: FormData
): Promise<TeacherFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    const name = formData.get("name") as string;
    const rank = formData.get("rank") as string;
    const position = formData.get("position") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const photo = formData.get("photo") as File;

    if (!name || !rank || !position || !category) {
      return { error: "Заполните все обязательные поля" };
    }

    let imageUrl: string | null = null;
    if (photo && photo.size > 0) {
      const photoError = validatePhoto(photo);
      if (photoError) return { error: photoError };
      imageUrl = await savePhoto(photo);
    }

    const maxOrder = await prisma.teacher.aggregate({
      _max: { order: true },
    });

    await prisma.teacher.create({
      data: {
        name,
        rank,
        position,
        description: description || null,
        imageUrl,
        category,
        order: (maxOrder._max.order ?? 0) + 1,
      },
    });

    invalidate();
    return { success: "Преподаватель добавлен" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при создании преподавателя" };
  }
}

export async function updateTeacher(
  _prev: TeacherFormState,
  formData: FormData
): Promise<TeacherFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const rank = formData.get("rank") as string;
    const position = formData.get("position") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const photo = formData.get("photo") as File;

    if (!id || !name || !rank || !position || !category) {
      return { error: "Заполните все обязательные поля" };
    }

    let imageUrl: string | undefined;
    if (photo && photo.size > 0) {
      const photoError = validatePhoto(photo);
      if (photoError) return { error: photoError };
      imageUrl = await savePhoto(photo);
    }

    await prisma.teacher.update({
      where: { id },
      data: {
        name,
        rank,
        position,
        description: description || null,
        category,
        ...(imageUrl !== undefined && { imageUrl }),
      },
    });

    invalidate();
    return { success: "Данные обновлены" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при обновлении" };
  }
}

export async function deleteTeacher(id: string): Promise<TeacherFormState> {
  try {
    if (!(await verifySession())) return { error: "Нет доступа" };

    const teacher = await prisma.teacher.findUnique({ where: { id } });
    if (!teacher) return { error: "Преподаватель не найден" };

    if (teacher.imageUrl) {
      const filepath = join(process.cwd(), "public", teacher.imageUrl);
      try {
        await unlink(filepath);
      } catch {
        // file might not exist
      }
    }

    await prisma.teacher.delete({ where: { id } });
    invalidate();
    return { success: "Преподаватель удален" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при удалении" };
  }
}
