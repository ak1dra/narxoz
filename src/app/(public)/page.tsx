import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { t } from "@/lib/i18n";
import { localizedContent } from "@/lib/content";
import { FadeIn } from "@/components/FadeIn";

export default async function HomePage() {
  const locale = await getLocale();
  const hero = t("hero", locale);
  const mis = t("mission", locale);
  const prog = t("programs", locale);
  const adm = t("admission", locale);
  const cont = t("contactsSection", locale);

  const allContents = await prisma.pageContent.findMany();
  const contentMap = Object.fromEntries(allContents.map((c) => [c.key, c.value]));
  const c = localizedContent(contentMap, locale);

  const contacts = await prisma.contact.findMany();
  const phones = contacts.filter((c) => c.type === "phone");
  const emails = contacts.filter((c) => c.type === "email");
  const addresses = contacts.filter((c) => c.type === "address");

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <span className="inline-block py-1 px-3 bg-primary-fixed text-on-primary-fixed text-xs font-bold tracking-widest rounded-full mb-6 uppercase">
              {c("home_hero_badge", hero.badge)}
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface leading-[1.1] mb-8">
              {c("home_hero_title", hero.title)
                .split(" ")
                .map((word, i, arr) =>
                  i === Math.floor(arr.length / 2) ? (
                    <span key={i}>
                      {" "}
                      <span className="text-primary italic">{word}</span>{" "}
                    </span>
                  ) : (
                    <span key={i}>
                      {i > 0 ? " " : ""}
                      {word}
                    </span>
                  )
                )}
            </h1>
            <p className="text-xl text-secondary max-w-xl mb-10 leading-relaxed">
              {c("home_hero_subtitle", hero.subtitle)}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#programs"
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-container transition-all group"
              >
                {hero.explorePrograms}
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
              <a
                href="#mission"
                className="border-2 border-outline-variant text-primary px-8 py-4 rounded-xl font-bold hover:bg-surface-container transition-all"
              >
                {hero.ourMission}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                className="w-full h-full object-cover"
                alt={hero.heroAlt}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOjdM9q4PtdKRjctOR7I2DS5Ft9m2BLjUmstweBZIh8iEW_SUbs7WsoRLmkE55g_lVNCYoRZeHo1itL0FHSCuplvCruWFxEZEu8_vibqgBygZPAzZTbm2B4nfh3YI5eRq-dS93JjT3Q3OYsbtSn8d_DLC2jiLRaYtHh1m2aR22-f7EsBR3cLP1AhQh9Mv7bFgHdSUxL0-U4Ny7T914yfCDyk45CifKsTpZfoWAhYAk7q74dq_2mXo7L9wfKgC4PRwubcJacFNjv5Zo"
                width={640}
                height={800}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-2xl shadow-xl border border-surface-container-high max-w-[240px]">
              <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                {hero.deadlineLabel}
              </p>
              <p className="text-2xl font-headline font-extrabold text-primary mb-1">
                {hero.deadlineDate}
              </p>
              <p className="text-sm text-on-surface-variant leading-tight">
                {hero.deadlineText}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-surface-container-low opacity-50 clip-path-slant"></div>
      </section>

      {/* Mission & Values */}
      <section id="mission" className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface mb-6">
                  {c("about_mission_title", mis.title)}
                </h2>
                <p className="text-lg text-secondary">
                  {c("about_mission_text", mis.text)}
                </p>
              </div>
              <div className="hidden md:block">
                <span className="material-symbols-outlined text-primary text-6xl opacity-20">
                  military_tech
                </span>
              </div>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-primary p-10 rounded-2xl text-on-primary flex flex-col justify-between min-h-[320px] relative overflow-hidden group">
              <div className="z-10">
                <h3 className="text-3xl font-bold font-headline mb-4">
                  {mis.strategyTitle}
                </h3>
                <p className="text-on-primary/80 text-lg max-w-md">
                  {mis.strategyText}
                </p>
              </div>
              <div className="mt-8 z-10">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">verified</span>
                    {mis.modernCurriculum}
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">verified</span>
                    {mis.expertFaculty}
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">verified</span>
                    {mis.careerPlacement}
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">verified</span>
                    {mis.specializedLabs}
                  </li>
                </ul>
              </div>
              <span className="material-symbols-outlined absolute -right-8 -bottom-8 text-[200px] opacity-10 rotate-12 transition-transform group-hover:rotate-0 duration-700">
                shield
              </span>
            </div>
            <div className="bg-surface-container-high p-10 rounded-2xl flex flex-col justify-center gap-8">
              <div>
                <p className="text-4xl font-headline font-black text-primary">
                  15+
                </p>
                <p className="text-secondary font-medium">
                  {mis.yearsExcellence}
                </p>
              </div>
              <div className="h-px bg-outline-variant opacity-30"></div>
              <div>
                <p className="text-4xl font-headline font-black text-primary">
                  2.5{locale === "kk" ? " мың" : " тыс."}
                </p>
                <p className="text-secondary font-medium">
                  {mis.commissionedOfficers}
                </p>
              </div>
              <div className="h-px bg-outline-variant opacity-30"></div>
              <div>
                <p className="text-4xl font-headline font-black text-primary">
                  100%
                </p>
                <p className="text-secondary font-medium">
                  {mis.employmentRate}
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-surface-container flex flex-col gap-6">
              <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  radar
                </span>
              </div>
              <h4 className="text-xl font-bold font-headline">
                {mis.intelCyber}
              </h4>
              <p className="text-secondary leading-relaxed">
                {mis.intelCyberText}
              </p>
              <a
                className="text-primary font-bold flex items-center gap-2 text-sm mt-auto"
                href="#programs"
              >
                {mis.learnMore}{" "}
                <span className="material-symbols-outlined text-sm">
                  north_east
                </span>
              </a>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-surface-container flex flex-col gap-6">
              <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  groups
                </span>
              </div>
              <h4 className="text-xl font-bold font-headline">
                {mis.commandLeadership}
              </h4>
              <p className="text-secondary leading-relaxed">
                {mis.commandLeadershipText}
              </p>
              <a
                className="text-primary font-bold flex items-center gap-2 text-sm mt-auto"
                href="#programs"
              >
                {mis.learnMore}{" "}
                <span className="material-symbols-outlined text-sm">
                  north_east
                </span>
              </a>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-surface-container flex flex-col gap-6">
              <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  local_shipping
                </span>
              </div>
              <h4 className="text-xl font-bold font-headline">
                {mis.logistics}
              </h4>
              <p className="text-secondary leading-relaxed">
                {mis.logisticsText}
              </p>
              <a
                className="text-primary font-bold flex items-center gap-2 text-sm mt-auto"
                href="#programs"
              >
                {mis.learnMore}{" "}
                <span className="material-symbols-outlined text-sm">
                  north_east
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface mb-4">
                {prog.title}
              </h2>
              <p className="text-lg text-secondary max-w-2xl mx-auto">
                {prog.subtitle}
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {([
              { icon: "shield", title: prog.reserveOfficer, text: prog.reserveOfficerText, dur: prog.reserveOfficerDuration },
              { icon: "military_tech", title: prog.reserveSergeant, text: prog.reserveSergeantText, dur: prog.reserveSergeantDuration },
              { icon: "school", title: prog.reserveSoldier, text: prog.reserveSoldierText, dur: prog.reserveSoldierDuration },
            ] as const).map((p, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl border border-surface-container p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <span className="material-symbols-outlined text-primary group-hover:text-white text-2xl">
                      {p.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-headline font-bold text-on-surface mb-3">
                    {p.title}
                  </h3>
                  <p className="text-secondary leading-relaxed mb-6">
                    {p.text}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {p.dur}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Section */}
      <section id="admission" className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
          <div className="bg-inverse-surface rounded-[2rem] overflow-hidden relative">
            <div className="absolute inset-0 z-0">
              <Image
                className="w-full h-full object-cover opacity-30"
                alt={adm.campusAlt}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPs9l-cHlFWswwpsuFFWIa8ocN3IDXfU-yAvphnpPgpvpyc4oQufjMwYYw6MeL8pYwStdYET7Y3vA1euqdPgK1F0tVNcrgmNqwd7wT_J6Hlp79FKDhIDiusxNvWswl-9DQI-8lKPT4OOcfLjRVX0C_K3xEev9HPe9cavNGIUwvMACUQ-liMVhaovGWg_4V8voJHvjKEm305uyUKA3dBgaHcAY_PAmULcESqmwQKFvkPkKXthLwzfulyV3qqEPP7DzDIK-nG4X93IP"
                fill
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface via-inverse-surface/80 to-transparent"></div>
            </div>
            <div className="relative z-10 px-8 py-16 md:p-20 flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-2/3">
                <h2 className="text-white font-headline text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
                  {adm.title.split(/(?<=\s)(Родине|Отанға)/i).map((part, i) =>
                    i === 1 ? (
                      <span key={i} className="text-primary-container">
                        {part}
                      </span>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </h2>
                <p className="text-slate-300 text-xl max-w-xl">
                  {adm.subtitle}
                </p>
              </div>
              <div className="md:w-1/3 flex flex-col gap-4 w-full">
                <a
                  href="/contacts"
                  className="bg-primary text-on-primary py-5 rounded-2xl font-bold text-lg text-center hover:scale-[1.02] transition-transform shadow-2xl shadow-primary/30"
                >
                  {adm.apply}
                </a>
                <a
                  href="/teachers"
                  className="bg-white/10 backdrop-blur-md text-white py-5 rounded-2xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all text-center"
                >
                  {adm.ourTeachers}
                </a>
              </div>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* Contacts Section */}
      <section id="contacts" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface mb-4">
                {cont.title}
              </h2>
              <p className="text-lg text-secondary">{cont.subtitle}</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {phones.length > 0 && (
              <div className="bg-white rounded-2xl border border-surface-container p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-blue-600 text-2xl">
                    call
                  </span>
                </div>
                <h3 className="text-lg font-headline font-bold text-on-surface mb-4">
                  {cont.phone}
                </h3>
                <div className="space-y-2">
                  {phones.map((p) => (
                    <div key={p.id}>
                      <a
                        href={`tel:${p.value.replace(/[^\d+]/g, "")}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {p.value}
                      </a>
                      {p.label && (
                        <p className="text-sm text-secondary">{p.label}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {emails.length > 0 && (
              <div className="bg-white rounded-2xl border border-surface-container p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-amber-600 text-2xl">
                    mail
                  </span>
                </div>
                <h3 className="text-lg font-headline font-bold text-on-surface mb-4">
                  {cont.email}
                </h3>
                <div className="space-y-2">
                  {emails.map((e) => (
                    <div key={e.id}>
                      <a
                        href={`mailto:${e.value}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {e.value}
                      </a>
                      {e.label && (
                        <p className="text-sm text-secondary">{e.label}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {addresses.length > 0 && (
              <div className="bg-white rounded-2xl border border-surface-container p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-green-600 text-2xl">
                    location_on
                  </span>
                </div>
                <h3 className="text-lg font-headline font-bold text-on-surface mb-4">
                  {cont.address}
                </h3>
                <div className="space-y-2">
                  {addresses.map((a) => (
                    <div key={a.id}>
                      <p className="text-on-surface font-medium">{a.value}</p>
                      {a.label && (
                        <p className="text-sm text-secondary">{a.label}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
