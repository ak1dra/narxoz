"use client";

import { useState, useCallback } from "react";
import { deleteTeacher } from "@/actions/teachers";
import { TeacherForm } from "./TeacherForm";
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

export function TeachersAdmin({ teachers }: { teachers: Teacher[] }) {
  const [editTeacher, setEditTeacher] = useState<Teacher | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const filtered = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.rank.toLowerCase().includes(search.toLowerCase()) ||
      t.position.toLowerCase().includes(search.toLowerCase())
  );

  const leadership = filtered.filter((t) => t.category === "leadership");
  const faculty = filtered.filter((t) => t.category === "faculty");

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Удалить преподавателя «${name}»?`)) return;
    const result = await deleteTeacher(id);
    if (result?.success) setToast({ message: result.success, type: "success" });
    else if (result?.error) setToast({ message: result.error, type: "error" });
  };

  const openCreate = () => {
    setEditTeacher(undefined);
    setShowForm(true);
  };

  const openEdit = (teacher: Teacher) => {
    setEditTeacher(teacher);
    setShowForm(true);
  };

  const closeForm = useCallback(() => {
    setShowForm(false);
    setEditTeacher(undefined);
  }, []);

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {showForm && <TeacherForm teacher={editTeacher} onClose={closeForm} />}

      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
              Преподаватели
            </h1>
            <p className="mt-1 text-[13px] text-slate-500">
              {teachers.length} преподавател{teachers.length === 1 ? "ь" : "ей"}{" "}
              в системе
            </p>
          </div>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Добавить
          </button>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-slate-400">
            search
          </span>
          <input
            type="text"
            placeholder="Поиск по ФИО, званию или должности..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-[13px] text-on-surface placeholder:text-slate-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>

        {/* Leadership */}
        {leadership.length > 0 && (
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px flex-1 bg-slate-200"></span>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400 shrink-0">
                Руководство
              </span>
              <span className="h-px flex-1 bg-slate-200"></span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {leadership.map((teacher) => (
                <TeacherCard
                  key={teacher.id}
                  teacher={teacher}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        )}

        {/* Faculty */}
        {faculty.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px flex-1 bg-slate-200"></span>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400 shrink-0">
                Преподавательский состав
              </span>
              <span className="h-px flex-1 bg-slate-200"></span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {faculty.map((teacher) => (
                <TeacherCard
                  key={teacher.id}
                  teacher={teacher}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">
              {search ? "search_off" : "group_add"}
            </span>
            <p className="text-[14px] font-medium text-slate-500">
              {search
                ? "Ничего не найдено"
                : "Преподаватели ещё не добавлены"}
            </p>
            {!search && (
              <button
                onClick={openCreate}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined text-[16px]">
                  add
                </span>
                Добавить первого
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function TeacherCard({
  teacher,
  onEdit,
  onDelete,
}: {
  teacher: {
    id: string;
    name: string;
    rank: string;
    position: string;
    description: string | null;
    imageUrl: string | null;
    category: string;
  };
  onEdit: (t: typeof teacher) => void;
  onDelete: (id: string, name: string) => void;
}) {
  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300/80">
      {teacher.imageUrl ? (
        <img
          src={teacher.imageUrl}
          alt=""
          className="h-14 w-14 shrink-0 rounded-xl object-cover shadow-sm"
        />
      ) : (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
          <span className="material-symbols-outlined text-2xl">person</span>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-on-surface truncate">
              {teacher.name}
            </p>
            <p className="text-[12px] text-primary font-medium">
              {teacher.rank} · {teacher.position}
            </p>
          </div>
          <div className="flex shrink-0 gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(teacher)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
              title="Редактировать"
            >
              <span className="material-symbols-outlined text-[18px]">
                edit
              </span>
            </button>
            <button
              onClick={() => onDelete(teacher.id, teacher.name)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
              title="Удалить"
            >
              <span className="material-symbols-outlined text-[18px]">
                delete
              </span>
            </button>
          </div>
        </div>
        {teacher.description && (
          <p className="mt-1.5 text-[12px] text-slate-500 line-clamp-2 leading-relaxed">
            {teacher.description}
          </p>
        )}
      </div>
    </div>
  );
}
