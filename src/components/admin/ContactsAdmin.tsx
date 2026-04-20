"use client";

import { useActionState, useState, useCallback } from "react";
import {
  createContact,
  updateContact,
  deleteContact,
  type ContactFormState,
} from "@/actions/contacts";
import { Toast } from "./Toast";

type Contact = {
  id: string;
  type: string;
  value: string;
  label: string | null;
};

const typeConfig: Record<string, { label: string; icon: string; color: string }> = {
  phone: { label: "Телефон", icon: "call", color: "from-blue-500 to-blue-700" },
  email: { label: "Email", icon: "mail", color: "from-amber-500 to-amber-700" },
  address: { label: "Адрес", icon: "location_on", color: "from-green-500 to-green-700" },
};

function ContactFormModal({
  contact,
  onDone,
}: {
  contact?: Contact;
  onDone: () => void;
}) {
  const isEdit = !!contact;
  const action = isEdit ? updateContact : createContact;
  const [state, formAction, pending] = useActionState<ContactFormState, FormData>(action, null);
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
              {isEdit ? "Редактировать" : "Добавить"} контакт
            </h2>
            <button
              onClick={onDone}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <form action={formAction} className="space-y-4">
            {isEdit && <input type="hidden" name="id" value={contact.id} />}

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-slate-700">
                Тип *
              </label>
              <select
                name="type"
                defaultValue={contact?.type ?? "phone"}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              >
                <option value="phone">Телефон</option>
                <option value="email">Email</option>
                <option value="address">Адрес</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-slate-700">
                Значение *
              </label>
              <input
                name="value"
                defaultValue={contact?.value ?? ""}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-slate-700">
                Подпись
              </label>
              <input
                name="label"
                defaultValue={contact?.label ?? ""}
                placeholder="Например: Приемная комиссия"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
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
                {pending ? "Сохранение..." : isEdit ? "Сохранить" : "Добавить"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export function ContactsAdmin({ contacts }: { contacts: Contact[] }) {
  const [showForm, setShowForm] = useState(false);
  const [editContact, setEditContact] = useState<Contact | undefined>();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const closeForm = useCallback(() => {
    setShowForm(false);
    setEditContact(undefined);
  }, []);

  const handleDelete = async (id: string, label: string) => {
    if (!confirm(`Удалить контакт «${label}»?`)) return;
    const result = await deleteContact(id);
    if (result?.success) setToast({ message: result.success, type: "success" });
    else if (result?.error) setToast({ message: result.error, type: "error" });
  };

  const grouped = {
    phone: contacts.filter((c) => c.type === "phone"),
    email: contacts.filter((c) => c.type === "email"),
    address: contacts.filter((c) => c.type === "address"),
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {showForm && (
        <ContactFormModal contact={editContact} onDone={closeForm} />
      )}

      <div className="max-w-4xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[28px] font-headline font-bold tracking-tight text-on-surface">
              Контакты
            </h1>
            <p className="mt-1 text-[13px] text-slate-500">
              Контактная информация, отображаемая на сайте
            </p>
          </div>
          <button
            onClick={() => {
              setEditContact(undefined);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Добавить
          </button>
        </div>

        <div className="space-y-6">
          {(Object.entries(grouped) as [string, Contact[]][]).map(
            ([type, items]) => {
              if (items.length === 0) return null;
              const cfg = typeConfig[type] ?? {
                label: type,
                icon: "info",
                color: "from-slate-500 to-slate-700",
              };
              return (
                <div key={type}>
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${cfg.color} shadow-sm`}
                    >
                      <span className="material-symbols-outlined text-white text-[16px]">
                        {cfg.icon}
                      </span>
                    </div>
                    <span className="text-[13px] font-bold text-on-surface">
                      {cfg.label}
                    </span>
                    <span className="text-[12px] text-slate-400">
                      ({items.length})
                    </span>
                  </div>
                  <div className="space-y-2">
                    {items.map((contact) => (
                      <div
                        key={contact.id}
                        className="group flex items-center gap-4 rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-medium text-on-surface truncate">
                            {contact.value}
                          </p>
                          {contact.label && (
                            <p className="text-[12px] text-slate-400 mt-0.5">
                              {contact.label}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              setEditContact(contact);
                              setShowForm(true);
                            }}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              edit
                            </span>
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                contact.id,
                                contact.label ?? contact.value
                              )
                            }
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              delete
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </div>

        {contacts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">
              contact_phone
            </span>
            <p className="text-[14px] font-medium text-slate-500">
              Контакты пока не добавлены
            </p>
          </div>
        )}
      </div>
    </>
  );
}
