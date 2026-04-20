"use client";

import { deleteInquiry } from "@/actions/inquiry";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteInquiryButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Удалить эту заявку?")) return;
    setLoading(true);
    await deleteInquiry(id);
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50"
    >
      <span className="material-symbols-outlined text-[18px]">
        {loading ? "hourglass_empty" : "delete"}
      </span>
    </button>
  );
}
