"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createTeacher,
  updateTeacher,
  type TeacherFormState,
} from "@/actions/teachers";
import { Toast } from "./Toast";

type Teacher = {
  id: string;
  name: string;
  rank: string;
  position: string;
  description: string | null;
  imageUrl: string | null;
  category: string;
};

type Props = {
  teacher?: Teacher;
  onClose: () => void;
};

export function TeacherForm({ teacher, onClose }: Props) {
  const isEdit = !!teacher;
  const action = isEdit ? updateTeacher : createTeacher;
  const [state, formAction, pending] = useActionState<TeacherFormState, FormData>(action, null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  useEffect(() => {
    if (state?.success) {
      setToast({ message: state.success, type: "success" });
      const t = setTimeout(onClose, 1200);
      return () => clearTimeout(t);
    }
    if (state?.error) {
      setToast({ message: state.error, type: "error" });
    }
  }, [state, onClose]);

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
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-on-surface">
              {isEdit ? "Редактировать" : "Добавить"} преподавателя
            </h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <form action={formAction} className="space-y-4">
            {isEdit && <input type="hidden" name="id" value={teacher.id} />}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  ФИО *
                </label>
                <input
                  name="name"
                  defaultValue={teacher?.name ?? ""}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Звание *
                </label>
                <input
                  name="rank"
                  defaultValue={teacher?.rank ?? ""}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Должность *
                </label>
                <input
                  name="position"
                  defaultValue={teacher?.position ?? ""}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Категория *
                </label>
                <select
                  name="category"
                  defaultValue={teacher?.category ?? "faculty"}
                  className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="leadership">Руководство</option>
                  <option value="faculty">Преподаватель</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Описание
              </label>
              <textarea
                name="description"
                defaultValue={teacher?.description ?? ""}
                rows={3}
                className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Фото{" "}
                {isEdit && (
                  <span className="text-slate-400 font-normal">
                    (оставьте пустым, чтобы сохранить текущее)
                  </span>
                )}
              </label>
              {teacher?.imageUrl && (
                <div className="mb-2 flex items-center gap-3">
                  <img
                    src={teacher.imageUrl}
                    alt=""
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <span className="text-xs text-slate-400">
                    {teacher.imageUrl}
                  </span>
                </div>
              )}
              <input
                type="file"
                name="photo"
                accept="image/*"
                className="w-full rounded-xl border border-slate-200 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface file:mr-4 file:rounded-lg file:border-0 file:bg-primary/10 file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-primary cursor-pointer"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={pending}
                className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container transition-all disabled:opacity-50"
              >
                {pending
                  ? "Сохранение..."
                  : isEdit
                    ? "Сохранить"
                    : "Добавить"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
