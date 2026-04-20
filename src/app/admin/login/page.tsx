"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white shadow-xl shadow-primary/30">
            Н
          </span>
          <h1 className="mt-6 font-headline text-2xl font-bold text-on-surface">
            Вход в админ-панель
          </h1>
          <p className="mt-2 text-sm text-secondary">
            Военная кафедра Университета Нархоз
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Пароль
            </label>
            <input
              type="password"
              name="password"
              required
              autoFocus
              placeholder="Введите пароль администратора"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {state?.error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              <span className="material-symbols-outlined text-lg">error</span>
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-container disabled:opacity-50"
          >
            {pending ? "Вход..." : "Войти"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          <a href="/" className="hover:text-primary transition-colors">
            ← Вернуться на сайт
          </a>
        </p>
      </div>
    </div>
  );
}
