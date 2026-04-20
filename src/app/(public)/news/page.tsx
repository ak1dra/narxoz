import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Новости",
  description: "Последние новости и события военной кафедры Университета Нархоз.",
};

export default async function NewsPage() {
  const locale = await getLocale();
  const news = await prisma.news.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Жаңалықтар" : "Новости"}
      subtitle={locale === "kk" ? "Соңғы жаңалықтар мен оқиғалар" : "Последние новости и события"}
      icon="newspaper"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Қызмет" : "Деятельность" },
        { label: locale === "kk" ? "Жаңалықтар" : "Новости" },
      ]}
    >
      {news.length > 0 ? (
        <div className="grid gap-6">
          {news.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-surface-container overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {item.imageUrl && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <time className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  {new Date(item.createdAt).toLocaleDateString(locale === "kk" ? "kk-KZ" : "ru-RU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="text-xl font-bold font-headline mt-2 text-on-surface">
                  {item.title}
                </h2>
                <p className="text-secondary mt-2 line-clamp-3 text-[15px]">
                  {item.content.replace(/<[^>]*>/g, "").slice(0, 200)}
                  {item.content.length > 200 ? "..." : ""}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon="newspaper" locale={locale} />
      )}
    </ArticleLayout>
  );
}
