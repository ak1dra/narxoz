import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { getLocale } from "@/lib/get-locale";
import { t } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты военной кафедры Университета Нархоз — телефоны, email, адрес и форма обратной связи.",
  openGraph: {
    title: "Контакты · Военная кафедра Нархоз",
    description:
      "Контакты военной кафедры Университета Нархоз — телефоны, email, адрес и форма обратной связи.",
  },
};

export default async function ContactsPage() {
  const locale = await getLocale();
  const cp = t("contactsPage", locale);

  const contacts = await prisma.contact.findMany();
  const phones = contacts.filter((c) => c.type === "phone");
  const emails = contacts.filter((c) => c.type === "email");
  const address = contacts.find((c) => c.type === "address");

  return (
    <div className="bg-surface font-body text-on-surface">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Title Section */}
        <div className="mb-16">
          <div className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold tracking-widest mb-6 font-label uppercase">
            {cp.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tighter text-on-surface mb-6 leading-[1.1]">
            {cp.heroTitle} <span className="text-primary">{cp.heroTitleAccent}</span>
          </h1>
          <p className="text-xl text-secondary max-w-2xl leading-relaxed">
            {cp.heroText}
          </p>
        </div>

        {/* Contact Info Cards — horizontal row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Phone cards */}
          {phones.map((phone) => (
            <div
              key={phone.id}
              className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/15 shadow-sm flex items-start gap-4"
            >
              <div className="bg-primary-container/10 p-3 rounded-xl text-primary shrink-0">
                <span className="material-symbols-outlined">phone_in_talk</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold font-label text-secondary uppercase tracking-wider mb-1">
                  {phone.label || cp.phoneLabel}
                </p>
                <a
                  href={`tel:${phone.value.replace(/[^\d+]/g, "")}`}
                  className="text-lg font-bold font-headline text-on-surface hover:text-primary transition-colors block"
                >
                  {phone.value}
                </a>
              </div>
            </div>
          ))}

          {/* Email card */}
          {emails.map((email) => (
            <div
              key={email.id}
              className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/15 shadow-sm flex items-start gap-4"
            >
              <div className="bg-primary-container/10 p-3 rounded-xl text-primary shrink-0">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold font-label text-secondary uppercase tracking-wider mb-1">
                  {email.label || cp.emailLabel}
                </p>
                <a
                  href={`mailto:${email.value}`}
                  className="text-lg font-bold font-headline text-on-surface hover:text-primary transition-colors block truncate"
                >
                  {email.value}
                </a>
              </div>
            </div>
          ))}

          {/* Working hours card */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/15 shadow-sm flex items-start gap-4">
            <div className="bg-primary-container/10 p-3 rounded-xl text-primary shrink-0">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <div>
              <p className="text-xs font-bold font-label text-secondary uppercase tracking-wider mb-1">
                {cp.hoursLabel}
              </p>
              <p className="text-lg font-bold font-headline text-on-surface">
                {cp.hoursValue}
              </p>
              <p className="text-sm text-secondary">{cp.hoursBreak}</p>
            </div>
          </div>
        </div>

        {/* Map + Form row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-24">
          {/* Map/Location Card */}
          <div className="lg:col-span-2 bg-surface-container-high p-8 rounded-3xl border-outline-variant/15 border overflow-hidden relative group min-h-[320px]">
            <div className="absolute inset-0 z-0 grayscale transition-all group-hover:grayscale-0 opacity-40">
              <Image
                className="w-full h-full object-cover"
                alt="Map pattern"
                src="/images/contact_14a08d29c8.jpg"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="relative z-10">
              <div className="bg-white p-3 rounded-xl w-fit text-primary mb-4 shadow-md">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2">
                {cp.locationTitle}
              </h3>
              {address ? (
                <p className="text-on-surface font-medium leading-relaxed">
                  {address.value}
                </p>
              ) : (
                <p className="text-on-surface font-medium leading-relaxed">
                  г. Алматы, ул. Жандосова, 55
                </p>
              )}
              <a
                className="inline-flex items-center gap-2 text-primary font-bold mt-6 hover:gap-3 transition-all"
                href="https://maps.google.com"
                target="_blank"
              >
                {cp.openInMaps}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <InquiryForm labels={cp} />
        </div>

        {/* Visual Anchor Section */}
        <div className="relative rounded-3xl overflow-hidden h-[500px] border border-outline-variant/10">
          <Image
            className="w-full h-full object-cover"
            alt="University building"
            src="/images/contact_4fb334ccc0.jpg"
            width={1280}
            height={500}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-12">
            <div className="max-w-2xl text-white">
              <h3 className="text-3xl font-extrabold font-headline mb-4">
                {cp.bannerTitle}
              </h3>
              <p className="text-white/90 text-lg">{cp.bannerText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
