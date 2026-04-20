import { Sidebar } from "@/components/admin/Sidebar";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireSession();

  const unreadInquiries = await prisma.inquiry.count({
    where: { isRead: false },
  });

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <Sidebar unreadInquiries={unreadInquiries} />
      <div className="ml-[272px] min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/60 bg-white/80 backdrop-blur-xl px-8">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[13px] font-medium text-slate-500">
              Система работает штатно
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">
                notifications
              </span>
            </div>
            <div className="ml-2 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
                А
              </div>
              <span className="text-[13px] font-medium text-on-surface">
                Администратор
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
