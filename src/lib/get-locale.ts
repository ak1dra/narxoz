import { cookies } from "next/headers";
import { type Locale, defaultLocale } from "./i18n";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const raw = cookieStore.get("locale")?.value;
  if (raw === "ru" || raw === "kk") return raw;
  return defaultLocale;
}
