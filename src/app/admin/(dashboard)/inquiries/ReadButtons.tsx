"use client";

import { markInquiryRead, markAllInquiriesRead } from "@/actions/inquiry";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function MarkReadButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handle() {
    setLoading(true);
    await markInquiryRead(id);
    router.refresh();
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      title="Отметить прочитанным"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-500 transition-all disabled:opacity-50"
    >
      <span className="material-symbols-outlined text-[18px]">
        {loading ? "hourglass_empty" : "mark_email_read"}
      </span>
    </button>
  );
}

export function MarkAllReadButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handle() {
    setLoading(true);
    await markAllInquiriesRead();
    router.refresh();
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-200 transition-all disabled:opacity-50"
    >
      <span className="material-symbols-outlined text-[16px]">done_all</span>
      {loading ? "..." : "Прочитать все"}
    </button>
  );
}
