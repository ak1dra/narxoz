import { ChangePasswordForm } from "./ChangePasswordForm";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
          Настройки
        </h1>
        <p className="mt-1 text-[15px] text-slate-500">
          Безопасность и конфигурация админ-панели
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-lg">lock</span>
            </div>
            <div>
              <h2 className="text-[15px] font-headline font-bold text-on-surface">
                Смена пароля
              </h2>
              <p className="text-[12px] text-slate-400 mt-0.5">
                Рекомендуется сменить пароль после первого входа
              </p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}
