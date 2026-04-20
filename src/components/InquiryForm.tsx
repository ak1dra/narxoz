"use client";

import { useActionState, useRef } from "react";
import { submitInquiry } from "@/actions/inquiry";

type Labels = {
  formTitle: string;
  formSubtitle: string;
  fieldName: string;
  fieldNamePlaceholder: string;
  fieldEmail: string;
  fieldEmailPlaceholder: string;
  fieldPhone: string;
  fieldPhonePlaceholder: string;
  fieldTopic: string;
  topicAdmission: string;
  topicPrograms: string;
  topicCooperation: string;
  topicOther: string;
  fieldMessage: string;
  fieldMessagePlaceholder: string;
  privacyNotice: string;
  submit: string;
};

export function InquiryForm({ labels }: { labels: Labels }) {
  const [state, formAction, pending] = useActionState(submitInquiry, null);
  const formRef = useRef<HTMLFormElement>(null);

  if (state?.success && formRef.current) {
    formRef.current.reset();
  }

  return (
    <div className="lg:col-span-3 bg-surface-container-lowest p-8 md:p-12 rounded-3xl border-outline-variant/15 border shadow-sm">
      <h2 className="text-3xl font-bold font-headline mb-4">
        {labels.formTitle}
      </h2>
      <p className="text-secondary mb-10">{labels.formSubtitle}</p>

      {state?.success && (
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-green-50 px-6 py-4 text-green-800">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <p className="text-sm font-medium">{state.success}</p>
        </div>
      )}

      {state?.error && (
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-red-50 px-6 py-4 text-red-700">
          <span className="material-symbols-outlined text-xl">error</span>
          <p className="text-sm font-medium">{state.error}</p>
        </div>
      )}

      <form ref={formRef} action={formAction} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold font-label text-secondary uppercase tracking-widest">
              {labels.fieldName}
            </label>
            <input
              name="name"
              required
              className="w-full bg-surface-container-high border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder={labels.fieldNamePlaceholder}
              type="text"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold font-label text-secondary uppercase tracking-widest">
              {labels.fieldEmail}
            </label>
            <input
              name="email"
              required
              className="w-full bg-surface-container-high border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder={labels.fieldEmailPlaceholder}
              type="email"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold font-label text-secondary uppercase tracking-widest">
              {labels.fieldPhone}
            </label>
            <input
              name="phone"
              className="w-full bg-surface-container-high border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder={labels.fieldPhonePlaceholder}
              type="tel"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold font-label text-secondary uppercase tracking-widest">
              {labels.fieldTopic}
            </label>
            <select
              name="topic"
              className="w-full bg-surface-container-high border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all appearance-none"
            >
              <option>{labels.topicAdmission}</option>
              <option>{labels.topicPrograms}</option>
              <option>{labels.topicCooperation}</option>
              <option>{labels.topicOther}</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold font-label text-secondary uppercase tracking-widest">
            {labels.fieldMessage}
          </label>
          <textarea
            name="message"
            required
            className="w-full bg-surface-container-high border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all resize-none"
            placeholder={labels.fieldMessagePlaceholder}
            rows={4}
          />
        </div>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-secondary leading-relaxed max-w-sm">
            {labels.privacyNotice}
          </p>
          <button
            className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4 rounded-xl font-bold font-headline hover:bg-primary-container transition-all flex items-center justify-center gap-3 group shrink-0 disabled:opacity-50"
            type="submit"
            disabled={pending}
          >
            {pending ? "Отправка..." : labels.submit}
            <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
              {pending ? "hourglass_empty" : "send"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
