import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [teacherCount, contactCount, contentCount, inquiryCount, recentTeachers] =
    await Promise.all([
      prisma.teacher.count(),
      prisma.contact.count(),
      prisma.pageContent.count(),
      prisma.inquiry.count(),
      prisma.teacher.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const stats = [
    {
      label: "Преподаватели",
      value: teacherCount,
      icon: "groups",
      href: "/admin/teachers",
      color: "from-primary to-red-700",
      shadow: "shadow-primary/20",
    },
    {
      label: "Контакты",
      value: contactCount,
      icon: "contact_phone",
      href: "/admin/contacts",
      color: "from-blue-600 to-blue-800",
      shadow: "shadow-blue-600/20",
    },
    {
      label: "Тексты страниц",
      value: contentCount,
      icon: "article",
      href: "/admin/content",
      color: "from-amber-500 to-amber-700",
      shadow: "shadow-amber-500/20",
    },
    {
      label: "Заявки",
      value: inquiryCount,
      icon: "inbox",
      href: "/admin/inquiries",
      color: "from-emerald-500 to-emerald-700",
      shadow: "shadow-emerald-500/20",
    },
  ];

  return (
    <div className="max-w-6xl">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
          Добро пожаловать
        </h1>
        <p className="mt-1 text-[15px] text-slate-500">
          Панель управления Военной кафедрой Университета Нархоз
        </p>
      </div>

      {/* Stats grid */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group relative overflow-hidden rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-4xl font-headline font-bold text-on-surface">
                  {stat.value}
                </p>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg ${stat.shadow} transition-transform duration-300 group-hover:scale-110`}
              >
                <span className="material-symbols-outlined text-white text-xl">
                  {stat.icon}
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-[12px] font-medium text-slate-400 group-hover:text-primary transition-colors">
              Управлять
              <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-0.5">
                arrow_forward
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Recent teachers */}
        <div className="lg:col-span-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-[15px] font-headline font-bold text-on-surface">
                Последние преподаватели
              </h2>
              <p className="text-[12px] text-slate-400 mt-0.5">
                Недавно добавленные в систему
              </p>
            </div>
            <Link
              href="/admin/teachers"
              className="text-[12px] font-bold text-primary hover:text-primary-container transition-colors"
            >
              Все →
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors"
              >
                {teacher.imageUrl ? (
                  <img
                    src={teacher.imageUrl}
                    alt=""
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                    <span className="material-symbols-outlined text-lg">
                      person
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface truncate">
                    {teacher.rank} {teacher.name}
                  </p>
                  <p className="text-[12px] text-slate-400">{teacher.position}</p>
                </div>
                <span
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                    teacher.category === "leadership"
                      ? "bg-primary/10 text-primary"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {teacher.category === "leadership"
                    ? "Руководство"
                    : "Преподаватель"}
                </span>
              </div>
            ))}
            {recentTeachers.length === 0 && (
              <div className="px-6 py-10 text-center text-[13px] text-slate-400">
                Преподаватели ещё не добавлены
              </div>
            )}
          </div>
        </div>

        {/* Quick actions + info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick actions */}
          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6">
            <h2 className="text-[15px] font-headline font-bold text-on-surface mb-4">
              Быстрые действия
            </h2>
            <div className="space-y-2">
              <Link
                href="/admin/teachers"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium text-slate-600 bg-slate-50 hover:bg-primary/10 hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">
                  person_add
                </span>
                Добавить преподавателя
              </Link>
              <Link
                href="/admin/contacts"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium text-slate-600 bg-slate-50 hover:bg-primary/10 hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                Редактировать контакты
              </Link>
              <Link
                href="/admin/content"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium text-slate-600 bg-slate-50 hover:bg-primary/10 hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">
                  edit_note
                </span>
                Обновить тексты сайта
              </Link>
            </div>
          </div>

          {/* Site info card */}
          <div className="rounded-2xl bg-gradient-to-br from-on-surface to-slate-800 p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-xl opacity-60">
                military_tech
              </span>
              <h3 className="text-[14px] font-headline font-bold">
                О системе
              </h3>
            </div>
            <div className="space-y-3 text-[12px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Версия</span>
                <span className="font-mono font-medium">1.0.0</span>
              </div>
              <div className="h-px bg-white/10"></div>
              <div className="flex justify-between">
                <span className="text-slate-400">Платформа</span>
                <span className="font-medium">Next.js 16</span>
              </div>
              <div className="h-px bg-white/10"></div>
              <div className="flex justify-between">
                <span className="text-slate-400">База данных</span>
                <span className="font-medium">SQLite + Prisma</span>
              </div>
            </div>
            <Link
              href="/"
              target="_blank"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 text-[12px] font-bold backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">
                open_in_new
              </span>
              Перейти на сайт
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
