"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export type InquiryFormState = {
  success?: string;
  error?: string;
} | null;

const INQUIRY_LIMIT = { maxAttempts: 3, windowMs: 15 * 60 * 1000 };

export async function submitInquiry(
  _prev: InquiryFormState,
  formData: FormData
): Promise<InquiryFormState> {
  try {
    const hdrs = await headers();
    const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { allowed } = checkRateLimit(`inquiry:${ip}`, INQUIRY_LIMIT);

    if (!allowed) {
      return { error: "Слишком много заявок. Попробуйте позже." };
    }

    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const phone = (formData.get("phone") as string)?.trim();
    const topic = (formData.get("topic") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!name || !email || !message) {
      return { error: "Заполните имя, email и сообщение" };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Некорректный email" };
    }

    await prisma.inquiry.create({
      data: {
        name,
        email,
        phone: phone || null,
        topic: topic || "Другое",
        message,
      },
    });

    return { success: "Заявка отправлена! Мы свяжемся с вами в ближайшее время." };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при отправке. Попробуйте позже." };
  }
}

export async function markInquiryRead(id: string) {
  if (!(await verifySession())) return { error: "Нет доступа" };

  try {
    await prisma.inquiry.update({ where: { id }, data: { isRead: true } });
    return { success: "Отмечено" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка" };
  }
}

export async function markAllInquiriesRead() {
  if (!(await verifySession())) return { error: "Нет доступа" };

  try {
    await prisma.inquiry.updateMany({ where: { isRead: false }, data: { isRead: true } });
    return { success: "Все отмечены" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка" };
  }
}

export async function deleteInquiry(id: string) {
  if (!(await verifySession())) return { error: "Нет доступа" };

  try {
    await prisma.inquiry.delete({ where: { id } });
    return { success: "Заявка удалена" };
  } catch (e) {
    console.error(e);
    return { error: "Ошибка при удалении" };
  }
}
