"use client";

import { useActionState, useState, useCallback } from "react";
import {
  updateContent,
  createContent,
  deleteContent,
  type ContentFormState,
} from "@/actions/content";
import { Toast } from "./Toast";

type PageContent = {
  id: string;
  key: string;
  value: string;
};

const keyDescriptions: Record<string, { label: string; page: string }> = {
  home_hero_title: { label: "Заголовок Hero", page: "Главная" },
  home_hero_subtitle: { label: "Подзаголовок Hero", page: "Главная" },
  home_hero_badge: { label: "Бейдж Hero", page: "Главная" },
  about_mission_title: { label: "Заголовок «Миссия»", page: "Главная" },
  about_mission_text: { label: "Текст «Миссия»", page: "Главная" },
  teachers_hero_title: { label: "Заголовок", page: "Преподаватели" },
  teachers_hero_subtitle: { label: "Подзаголовок", page: "Преподаватели" },
  teachers_achievements_text: { label: "Достижения", page: "Преподаватели" },
};

function ContentEditRow({
  content,
  onDelete,
}: {
  content: PageContent;
  onDelete: (id: string, key: string) => void;
}) {
  const [state, formAction, pending] = useActionState<ContentFormState, FormData>(
    updateContent,
    null
  );
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  if (state?.success && !toast) {
    setToast({ message: state.success, type: "success" });
  }
  if (state?.error && !toast) {
    setToast({ message: state.error, type: "error" });
  }

  const desc = keyDescriptions[content.key];

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <form
        action={formAction}
        className="group rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all overflow-hidden"
      >
        <input type="hidden" name="id" value={content.id} />

        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/30">
          <div className="flex items-center gap-3 min-w-0">
            <span className="material-symbols-outlined text-[18px] text-slate-400">
              article
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-on-surface truncate">
                {desc?.label ?? content.key}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                {desc?.page && (
                  <span className="text-[11px] font-medium text-primary bg-primary/8 px-2 py-0.5 rounded-md">
                    {desc.page}
                  </span>
                )}
                <span className="text-[11px] text-slate-400 font-mono">
                  {content.key}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onDelete(content.id, content.key)}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
            >
              <span className="material-symbols-outlined text-[16px]">
                delete
              </span>
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-primary/10 px-3.5 py-1.5 text-[12px] font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-50"
            >
              {pending ? (
                <span className="material-symbols-outlined text-[14px] animate-spin">
                  progress_activity
                </span>
              ) : (
                "Сохранить"
              )}
            </button>
          </div>
        </div>

        <div className="p-5">
          <textarea
            name="value"
            defaultValue={content.value}
            rows={content.value.length > 120 ? 4 : 2}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13px] text-on-surface leading-relaxed outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 resize-none transition-all"
          />
        </div>
      </form>
    </>
  );
}

function NewContentForm({ onDone }: { onDone: () => void }) {
  const [state, formAction, pending] = useActionState<ContentFormState, FormData>(
    createContent,
    null
  );
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  if (state?.success && !toast) {
    setToast({ message: state.success, type: "success" });
    setTimeout(onDone, 800);
  }
  if (state?.error && !toast) {
    setToast({ message: state.error, type: "error" });
  }

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) onDone();
        }}
      >
        <div
          className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
          style={{ animation: "slideIn 0.2s ease-out" }}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-on-surface">
              Добавить текстовый блок
            </h2>
            <button
              onClick={onDone}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <form action={formAction} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-slate-700">
                Ключ *
              </label>
              <input
                name="key"
                required
                placeholder="page_section_name"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-mono outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p className="mt-1.5 text-[11px] text-slate-400">
                Используйте snake_case: home_hero_title, about_text и т.д.
              </p>
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-slate-700">
                Содержимое *
              </label>
              <textarea
                name="value"
                required
                rows={4}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 resize-none"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onDone}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={pending}
                className="rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl transition-all disabled:opacity-50"
              >
                {pending ? "..." : "Добавить"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export function ContentAdmin({ contents }: { contents: PageContent[] }) {
  const [showNew, setShowNew] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const closeNew = useCallback(() => setShowNew(false), []);

  const handleDelete = async (id: string, key: string) => {
    if (!confirm(`Удалить блок «${key}»?`)) return;
    const result = await deleteContent(id);
    if (result?.success) setToast({ message: result.success, type: "success" });
    else if (result?.error) setToast({ message: result.error, type: "error" });
  };

  const homeContents = contents.filter((c) => c.key.startsWith("home_") || c.key.startsWith("about_"));
  const teacherContents = contents.filter((c) => c.key.startsWith("teachers_"));
  const otherContents = contents.filter(
    (c) =>
      !c.key.startsWith("home_") &&
      !c.key.startsWith("about_") &&
      !c.key.startsWith("teachers_")
  );

  const sections = [
    { title: "Главная страница", icon: "home", items: homeContents },
    { title: "Страница преподавателей", icon: "groups", items: teacherContents },
    { title: "Прочее", icon: "more_horiz", items: otherContents },
  ].filter((s) => s.items.length > 0);

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {showNew && <NewContentForm onDone={closeNew} />}

      <div className="max-w-4xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
              Тексты страниц
            </h1>
            <p className="mt-1 text-[13px] text-slate-500">
              {contents.length} текстов{contents.length === 1 ? "ый блок" : "ых блоков"}
              {" "}для управления контентом сайта
            </p>
          </div>
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Добавить блок
          </button>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <div className="mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-slate-400">
                  {section.icon}
                </span>
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate-400">
                  {section.title}
                </span>
                <span className="h-px flex-1 bg-slate-200"></span>
              </div>
              <div className="space-y-3">
                {section.items.map((c) => (
                  <ContentEditRow
                    key={c.id}
                    content={c}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {contents.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">
              article
            </span>
            <p className="text-[14px] font-medium text-slate-500">
              Текстовых блоков пока нет
            </p>
          </div>
        )}
      </div>
    </>
  );
}
