"use client";

import { switchLocale } from "@/actions/locale";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const nextLocale: Locale = locale === "ru" ? "kk" : "ru";

  return (
    <button
      onClick={() => switchLocale(nextLocale)}
      className="relative flex items-center gap-0.5 rounded-full bg-surface-container-high px-1 py-1 text-[13px] font-bold transition-all hover:shadow-md"
    >
      <span
        className={`relative z-10 rounded-full px-3 py-1.5 transition-all duration-200 ${
          locale === "ru"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-secondary hover:text-on-surface"
        }`}
      >
        Рус
      </span>
      <span
        className={`relative z-10 rounded-full px-3 py-1.5 transition-all duration-200 ${
          locale === "kk"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-secondary hover:text-on-surface"
        }`}
      >
        Қаз
      </span>
    </button>
  );
}
