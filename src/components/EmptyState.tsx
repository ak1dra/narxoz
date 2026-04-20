import type { Locale } from "@/lib/i18n";

export function EmptyState({
  icon = "construction",
  locale,
}: {
  icon?: string;
  locale: Locale;
}) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-surface-container to-surface-container-high p-16 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-8 left-12 w-24 h-24 rounded-full bg-primary" />
        <div className="absolute bottom-12 right-16 w-32 h-32 rounded-full bg-primary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary" />
      </div>

      <div className="relative z-10">
        <span className="material-symbols-outlined text-6xl text-primary/30 mb-6 block animate-float">
          {icon}
        </span>
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
          <p className="text-lg font-bold font-headline text-on-surface">
            {locale === "kk" ? "Бет әзірлену үстінде" : "Страница в разработке"}
          </p>
        </div>
        <p className="text-sm text-secondary max-w-sm mx-auto">
          {locale === "kk"
            ? "Мазмұн жуық арада қолжетімді болады. Жаңалықтардан хабардар болыңыз!"
            : "Содержание скоро будет доступно. Следите за обновлениями!"}
        </p>
      </div>
    </div>
  );
}
