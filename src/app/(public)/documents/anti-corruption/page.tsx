import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Антикоррупционная политика",
  description: "Антикоррупционная политика и меры противодействия коррупции на военной кафедре Нархоз.",
};

export default async function AntiCorruptionPage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_anti_corruption_kk" : "page_anti_corruption";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Сыбайлас жемқорлыққа қарсы саясат" : "Антикоррупционная политика"}
      subtitle={locale === "kk" ? "Сыбайлас жемқорлыққа қарсы іс-шаралар" : "Меры противодействия коррупции"}
      icon="gavel"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Құжаттар" : "Документы" },
        { label: locale === "kk" ? "Антикоррупция" : "Антикоррупция" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="gavel" locale={locale} />
      )}
    </ArticleLayout>
  );
}
