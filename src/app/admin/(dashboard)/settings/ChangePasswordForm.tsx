"use client";

import { useActionState } from "react";
import { changePassword } from "@/actions/settings";

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePassword, null);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label className="mb-1.5 block text-[13px] font-medium text-slate-600">
          Текущий пароль
        </label>
        <input
          type="password"
          name="current"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          placeholder="Введите текущий пароль"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-[13px] font-medium text-slate-600">
          Новый пароль
        </label>
        <input
          type="password"
          name="new"
          required
          minLength={8}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          placeholder="Минимум 8 символов"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-[13px] font-medium text-slate-600">
          Подтвердите новый пароль
        </label>
        <input
          type="password"
          name="confirm"
          required
          minLength={8}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          placeholder="Повторите новый пароль"
        />
      </div>

      {state?.error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="material-symbols-outlined text-lg">error</span>
          {state.error}
        </div>
      )}

      {state?.success && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          {state.success}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-container disabled:opacity-50"
      >
        {pending ? "Сохранение..." : "Сменить пароль"}
      </button>
    </form>
  );
}
