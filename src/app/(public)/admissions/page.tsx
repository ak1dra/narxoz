import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { getLocale } from "@/lib/get-locale";
import { t } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Поступление",
  description:
    "Условия поступления на военную кафедру Университета Нархоз — требования, сроки, документы и этапы отбора.",
  openGraph: {
    title: "Поступление · Военная кафедра Нархоз",
    description:
      "Условия поступления на военную кафедру Университета Нархоз — требования, сроки, документы и этапы отбора.",
  },
};

export default async function AdmissionsPage() {
  const locale = await getLocale();
  const ap = t("admissionsPage", locale);

  return (
    <div className="bg-surface font-body text-on-surface">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-inverse-surface p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
            <div className="relative z-10 md:w-3/5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-fixed-dim text-xs font-bold tracking-widest mb-6 font-label uppercase">
                {ap.badge}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white font-headline leading-tight tracking-tighter mb-6">
                {ap.heroTitle}{" "}
                <span className="text-primary-fixed-dim">{ap.heroTitleAccent}</span>
              </h1>
              <p className="text-lg text-secondary-fixed opacity-90 max-w-xl mb-8 leading-relaxed">
                {ap.heroText}
              </p>
              <div className="flex gap-4">
                <a
                  className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
                  href="#timeline"
                >
                  {ap.exploreTimeline}
                  <span className="material-symbols-outlined">arrow_downward</span>
                </a>
              </div>
            </div>
            <div className="md:w-2/5 w-full aspect-square relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent rounded-3xl z-10"></div>
              <Image
                alt="Military Training"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
                src="/images/admission_0f9770fe19.jpg"
                width={600}
                height={600}
                priority
              />
            </div>
          </div>
        </section>

        {/* Timeline Calendar Section */}
        <section className="mb-24" id="timeline">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold font-headline text-on-surface tracking-tighter mb-4">
                {ap.calendarTitle}
              </h2>
              <p className="text-secondary font-medium">{ap.calendarSubtitle}</p>
            </div>
            <div className="flex gap-2">
              <div className="px-4 py-2 bg-surface-container-high rounded-lg text-primary font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">event</span>
                {ap.applicationsOpen}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { num: "01", title: ap.step1Title, text: ap.step1Text, date: ap.step1Date },
              { num: "02", title: ap.step2Title, text: ap.step2Text, date: ap.step2Date },
              { num: "03", title: ap.step3Title, text: ap.step3Text, date: ap.step3Date },
              { num: "04", title: ap.step4Title, text: ap.step4Text, date: ap.step4Date },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10 group hover:bg-primary transition-colors duration-500"
              >
                <div className="text-5xl font-black text-surface-container-highest group-hover:text-white/20 mb-6 transition-colors">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold font-headline mb-2 group-hover:text-white">
                  {step.title}
                </h3>
                <p className="text-secondary group-hover:text-white/80 text-sm mb-4">
                  {step.text}
                </p>
                <div className="mt-auto pt-4 border-t border-outline-variant/20 group-hover:border-white/20">
                  <span className="text-primary font-bold group-hover:text-white">
                    {step.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Required Documents */}
        <section className="mb-24">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold font-headline text-on-surface tracking-tighter mb-4">
              {ap.docsTitle}
            </h2>
            <p className="text-secondary font-medium">{ap.docsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4 bg-surface-container-low p-8 rounded-[2rem] flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  badge
                </span>
                <h4 className="text-xl font-bold font-headline mb-2">{ap.docId}</h4>
                <p className="text-sm text-secondary leading-relaxed">{ap.docIdText}</p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-primary font-bold text-sm">
                <span className="material-symbols-outlined">check_circle</span>
                {ap.required}
              </div>
            </div>
            <div className="md:col-span-4 bg-white p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  description
                </span>
                <h4 className="text-xl font-bold font-headline mb-2">
                  {ap.docMilitary}
                </h4>
                <p className="text-sm text-secondary leading-relaxed">
                  {ap.docMilitaryText}
                </p>
              </div>
            </div>
            <div className="md:col-span-4 bg-surface-container-high p-8 rounded-[2rem] flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  school
                </span>
                <h4 className="text-xl font-bold font-headline mb-2">
                  {ap.docEnrollment}
                </h4>
                <p className="text-sm text-secondary leading-relaxed">
                  {ap.docEnrollmentText}
                </p>
              </div>
            </div>
            <div className="md:col-span-8 bg-inverse-surface p-10 rounded-[2rem] text-white flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <h4 className="text-2xl font-bold font-headline mb-4">
                  {ap.additionalDocs}
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-secondary-fixed">
                    <span className="material-symbols-outlined text-primary-fixed-dim">
                      add_photo_alternate
                    </span>
                    {ap.docPhotos}
                  </li>
                  <li className="flex items-center gap-3 text-secondary-fixed">
                    <span className="material-symbols-outlined text-primary-fixed-dim">
                      folder_shared
                    </span>
                    {ap.docAddress}
                  </li>
                  <li className="flex items-center gap-3 text-secondary-fixed">
                    <span className="material-symbols-outlined text-primary-fixed-dim">
                      history_edu
                    </span>
                    {ap.docBio}
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/3 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-primary-fixed-dim mb-2">
                  {ap.important}
                </p>
                <p className="text-sm leading-relaxed text-surface-container-highest">
                  {ap.importantText}
                </p>
              </div>
            </div>
            <div className="md:col-span-4 bg-primary text-white p-8 rounded-[2rem] flex flex-col justify-center items-center text-center">
              <span
                className="material-symbols-outlined text-6xl mb-4"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                file_download
              </span>
              <h4 className="text-xl font-bold font-headline mb-2">
                {ap.downloadChecklist}
              </h4>
              <button className="mt-4 bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-surface-container-lowest transition-colors">
                {ap.pdfDoc}
              </button>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-headline text-on-surface tracking-tighter mb-4">
              {ap.stepsTitle}
            </h2>
            <p className="text-secondary font-medium max-w-2xl mx-auto">
              {ap.stepsSubtitle}
            </p>
          </div>
          <div className="space-y-12 relative">
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-outline-variant/30 -translate-x-1/2"></div>

            {/* Step 1 — left */}
            <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-24">
              <div className="flex-1 md:text-right order-2 md:order-1">
                <h4 className="text-2xl font-bold font-headline mb-3">{ap.stepReg}</h4>
                <p className="text-secondary leading-relaxed">{ap.stepRegText}</p>
              </div>
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-xl order-1 md:order-2">
                1
              </div>
              <div className="flex-1 order-3"></div>
            </div>

            {/* Step 2 — right */}
            <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-24">
              <div className="flex-1 order-2 md:order-1"></div>
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-xl order-1 md:order-2">
                2
              </div>
              <div className="flex-1 order-3">
                <h4 className="text-2xl font-bold font-headline mb-3">
                  {ap.stepSelection}
                </h4>
                <p className="text-secondary leading-relaxed">{ap.stepSelectionText}</p>
              </div>
            </div>

            {/* Step 3 — left */}
            <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-24">
              <div className="flex-1 md:text-right order-2 md:order-1">
                <h4 className="text-2xl font-bold font-headline mb-3">
                  {ap.stepMedical}
                </h4>
                <p className="text-secondary leading-relaxed">{ap.stepMedicalText}</p>
              </div>
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-xl order-1 md:order-2">
                3
              </div>
              <div className="flex-1 order-3"></div>
            </div>

            {/* Step 4 — right */}
            <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-24">
              <div className="flex-1 order-2 md:order-1"></div>
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-xl order-1 md:order-2">
                4
              </div>
              <div className="flex-1 order-3">
                <h4 className="text-2xl font-bold font-headline mb-3">
                  {ap.stepFitness}
                </h4>
                <p className="text-secondary leading-relaxed">{ap.stepFitnessText}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section>
          <div className="bg-surface-container-high rounded-[3rem] p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface mb-6 relative z-10">
              {ap.ctaTitle}
            </h2>
            <p className="text-secondary max-w-xl mx-auto mb-10 relative z-10">
              {ap.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform">
                {ap.ctaApply}
              </button>
              <button className="bg-white border-2 border-primary text-primary px-10 py-4 rounded-xl font-bold hover:bg-surface-container-lowest transition-colors">
                {ap.ctaContact}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
