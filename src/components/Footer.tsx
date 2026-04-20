import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";

export async function Footer({ locale }: { locale: Locale }) {
  const f = t("footer", locale);
  const nav = t("nav", locale);
  const cont = t("contactsSection", locale);

  const contacts = await prisma.contact.findMany();
  const phone = contacts.find((c) => c.type === "phone");
  const email = contacts.find((c) => c.type === "email");
  const address = contacts.find((c) => c.type === "address");

  const footerNav = [
    {
      title: nav.about,
      links: [
        { label: nav.history, href: "/about/history" },
        { label: nav.staff, href: "/teachers" },
        { label: nav.facilities, href: "/about/facilities" },
      ],
    },
    {
      title: nav.activity,
      links: [
        { label: nav.news, href: "/news" },
        { label: nav.political, href: "/activities/political" },
        { label: nav.science, href: "/activities/science" },
      ],
    },
    {
      title: nav.docs,
      links: [
        { label: nav.docsCenter, href: "/documents" },
        { label: nav.antiCorruption, href: "/documents/anti-corruption" },
        { label: nav.gallery, href: "/gallery" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-on-surface text-white font-body">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo.jpg"
                alt="Логотип"
                className="w-12 h-12 object-contain rounded-lg bg-white/10 p-1"
              />
              <span className="font-headline font-bold text-lg tracking-tight">
                {nav.brand}
              </span>
            </div>
            <p className="text-slate-400 max-w-xs leading-relaxed text-sm mb-6">
              {f.tagline}
            </p>
            {/* Contact info */}
            <div className="flex flex-col gap-2.5 text-sm">
              {phone && (
                <a
                  href={`tel:${phone.value.replace(/[^\d+]/g, "")}`}
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    call
                  </span>
                  {phone.value}
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email.value}`}
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    mail
                  </span>
                  {email.value}
                </a>
              )}
              {address && (
                <span className="text-slate-400 flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary mt-0.5">
                    location_on
                  </span>
                  <span className="line-clamp-2">{address.value}</span>
                </span>
              )}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((section) => (
            <div key={section.title}>
              <p className="font-headline font-bold text-[12px] uppercase tracking-widest text-slate-500 mb-4">
                {section.title}
              </p>
              <div className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} {f.copyright}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/contacts"
              className="text-slate-500 hover:text-white transition-colors text-xs"
            >
              {cont.title}
            </Link>
            <Link
              href="/admissions"
              className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-xs hover:bg-primary-container transition-all"
            >
              {nav.apply}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
