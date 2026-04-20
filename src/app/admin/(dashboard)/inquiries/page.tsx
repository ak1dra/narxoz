import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeleteInquiryButton } from "./DeleteButton";
import { MarkReadButton, MarkAllReadButton } from "./ReadButtons";

const PAGE_SIZE = 20;

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page ?? "1", 10));

  const [total, unreadCount, inquiries] = await Promise.all([
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { isRead: false } }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
            Заявки
          </h1>
          <p className="mt-1 text-[15px] text-slate-500">
            Обращения с формы обратной связи · {total} шт.
            {unreadCount > 0 && (
              <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[12px] font-bold text-primary">
                {unreadCount} новых
              </span>
            )}
          </p>
        </div>
        {unreadCount > 0 && <MarkAllReadButton />}
      </div>

      {total === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200/80 p-16 text-center">
          <span className="material-symbols-outlined text-5xl text-slate-300 mb-4 block">
            inbox
          </span>
          <p className="text-[15px] font-medium text-slate-500">
            Заявок пока нет
          </p>
          <p className="text-[13px] text-slate-400 mt-1">
            Они появятся здесь, когда кто-то отправит форму на странице контактов
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className={`rounded-2xl border shadow-sm overflow-hidden transition-all ${
                  inq.isRead
                    ? "bg-white border-slate-200/80"
                    : "bg-blue-50/40 border-blue-200/60"
                }`}
              >
                <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-100">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        inq.isRead
                          ? "bg-slate-100 text-slate-400"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg">
                        {inq.isRead ? "drafts" : "mail"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[14px] truncate ${
                          inq.isRead
                            ? "font-medium text-slate-600"
                            : "font-bold text-on-surface"
                        }`}
                      >
                        {inq.name}
                      </p>
                      <div className="flex items-center gap-3 mt-0.5 text-[12px] text-slate-400">
                        <span>{inq.email}</span>
                        {inq.phone && (
                          <>
                            <span className="text-slate-300">·</span>
                            <span>{inq.phone}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                      {inq.topic}
                    </span>
                    <span className="text-[12px] text-slate-400">
                      {inq.createdAt.toLocaleDateString("ru-RU", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    {!inq.isRead && <MarkReadButton id={inq.id} />}
                    <DeleteInquiryButton id={inq.id} />
                  </div>
                </div>
                <div className="px-6 py-4">
                  <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {inq.message}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={`/admin/inquiries?page=${currentPage - 1}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_left
                  </span>
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <Link
                    key={page}
                    href={`/admin/inquiries?page=${page}`}
                    className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-[13px] font-medium transition-all ${
                      page === currentPage
                        ? "bg-primary text-white shadow-md shadow-primary/25"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </Link>
                )
              )}
              {currentPage < totalPages && (
                <Link
                  href={`/admin/inquiries?page=${currentPage + 1}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_right
                  </span>
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
