"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";

function getNavSections(unreadCount: number) {
  return [
    {
      title: "Основное",
      items: [
        { href: "/admin", label: "Дашборд", icon: "space_dashboard", badge: 0 },
      ],
    },
    {
      title: "Управление контентом",
      items: [
        { href: "/admin/teachers", label: "Преподаватели", icon: "groups", badge: 0 },
        { href: "/admin/contacts", label: "Контакты", icon: "contact_phone", badge: 0 },
        { href: "/admin/content", label: "Тексты страниц", icon: "article", badge: 0 },
        { href: "/admin/inquiries", label: "Заявки", icon: "inbox", badge: unreadCount },
      ],
    },
    {
      title: "Настройки",
      items: [
        { href: "/admin/settings", label: "Настройки", icon: "settings", badge: 0 },
      ],
    },
  ];
}

export function Sidebar({ unreadInquiries = 0 }: { unreadInquiries?: number }) {
  const pathname = usePathname();
  const navSections = getNavSections(unreadInquiries);

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-[272px] flex-col bg-white border-r border-slate-200/80">
      {/* Logo */}
      <div className="flex h-[72px] items-center gap-3.5 px-7">
        <div className="relative">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-red-700 text-base font-bold text-white shadow-lg shadow-primary/25">
            Н
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500"></span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-[15px] font-bold tracking-tight text-on-surface">
            Нархоз
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            Военная кафедра
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-2">
        {navSections.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-white shadow-md shadow-primary/25"
                        : "text-slate-600 hover:bg-slate-50 hover:text-on-surface"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge > 0 && (
                      <span
                        className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                          isActive
                            ? "bg-white/25 text-white"
                            : "bg-primary text-white"
                        }`}
                      >
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="border-t border-slate-100 p-4 space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition-all hover:bg-slate-50 hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-[20px] text-slate-400">
            open_in_new
          </span>
          Открыть сайт
        </Link>
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition-all hover:bg-red-50 hover:text-red-600"
          >
            <span className="material-symbols-outlined text-[20px] text-slate-400">
              logout
            </span>
            Выйти из аккаунта
          </button>
        </form>
      </div>
    </aside>
  );
}
