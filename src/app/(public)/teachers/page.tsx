import type { Metadata } from "next";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { t } from "@/lib/i18n";
import { localizedContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Преподаватели",
  description:
    "Преподавательский состав военной кафедры Университета Нархоз — руководство, офицеры и инструкторы.",
  openGraph: {
    title: "Преподаватели · Военная кафедра Нархоз",
    description:
      "Преподавательский состав военной кафедры Университета Нархоз — руководство, офицеры и инструкторы.",
  },
};

export default async function TeachersPage() {
  const locale = await getLocale();
  const tp = t("teachersPage", locale);

  const [leadership, faculty, allContents] = await Promise.all([
    prisma.teacher.findMany({
      where: { category: "leadership" },
      orderBy: { order: "asc" },
    }),
    prisma.teacher.findMany({
      where: { category: "faculty" },
      orderBy: { order: "asc" },
    }),
    prisma.pageContent.findMany(),
  ]);

  const contentMap = Object.fromEntries(allContents.map((c) => [c.key, c.value]));
  const c = localizedContent(contentMap, locale);

  const heroTitle = c("teachers_hero_title", tp.defaultTitle);

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 pt-32 pb-12 mb-8">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-[0.6875rem] font-bold tracking-widest uppercase rounded-full mb-6">
              {tp.badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6 leading-[1.1]">
              {heroTitle}
            </h1>
          </div>
          <div className="pb-2">
            <p className="text-secondary max-w-xs text-lg border-l-2 border-primary-container pl-6 leading-relaxed">
              {c("teachers_hero_subtitle", tp.defaultSubtitle)}
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="bg-surface-container-low rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <span className="w-12 h-[2px] bg-primary"></span>
              <h2 className="text-2xl font-headline font-bold text-on-surface">
                {tp.leadershipTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {leadership.map((teacher) => (
                <div
                  key={teacher.id}
                  className="group flex flex-col sm:flex-row items-center sm:items-start gap-8 bg-surface-container-lowest p-6 sm:p-8 rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="w-40 h-40 sm:w-48 sm:h-64 shrink-0 rounded-full sm:rounded-xl overflow-hidden shadow-sm">
                    {teacher.imageUrl ? (
                      <Image
                        alt={teacher.name}
                        className="w-full h-full object-cover object-top"
                        src={teacher.imageUrl}
                        width={192}
                        height={256}
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-slate-400">
                          person
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center text-center sm:text-left">
                    <span className="text-primary font-bold text-xs tracking-widest mb-2 uppercase">
                      {teacher.position}
                    </span>
                    <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">
                      {teacher.rank} {teacher.name}
                    </h3>
                    {teacher.description && (
                      <p className="text-secondary text-sm leading-relaxed mb-4">
                        {teacher.description}
                      </p>
                    )}
                    <div className="flex justify-center sm:justify-start gap-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-primary">
                        <span className="material-symbols-outlined text-sm">
                          mail
                        </span>
                      </span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-primary">
                        <span className="material-symbols-outlined text-sm">
                          call
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[2px] bg-primary"></span>
            <h2 className="text-3xl font-headline font-bold text-on-surface">
              {tp.facultyTitle}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {faculty.map((teacher) => (
            <div key={teacher.id} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                {teacher.imageUrl ? (
                  <Image
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    src={teacher.imageUrl}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                    <span className="material-symbols-outlined text-5xl text-slate-400">
                      person
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white text-xs font-bold tracking-widest uppercase">
                    {teacher.position}
                  </span>
                </div>
              </div>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">
                {teacher.rank} {teacher.name}
              </h4>
              <p className="text-secondary text-sm">{teacher.description}</p>
            </div>
          ))}
        </div>

        {/* Bento style info box */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-surface-container p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-headline font-bold mb-4">
                {tp.achievementsTitle}
              </h3>
              <p className="text-secondary leading-relaxed mb-6">
                {c("teachers_achievements_text", tp.defaultAchievementsText)}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-sm font-bold">
                  {leadership.length + faculty.length}+ {tp.officersCount}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                <span className="text-sm font-bold">
                  5 {tp.candidatesCount}
                </span>
              </div>
            </div>
          </div>
          <div className="bg-primary p-8 rounded-3xl text-white flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-5xl mb-4">
              verified_user
            </span>
            <h4 className="text-xl font-headline font-bold mb-2">
              {tp.qualityStandard}
            </h4>
            <p className="text-white/80 text-sm">{tp.qualityText}</p>
          </div>
        </div>
      </section>
    </>
  );
}
