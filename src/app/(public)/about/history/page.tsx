import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "История кафедры",
  description: "История военной кафедры Университета Нархоз — от основания до наших дней.",
};

export default async function HistoryPage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_history_kk" : "page_history";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Тарих" : "История кафедры"}
      subtitle={locale === "kk" ? "Қалыптасу мен даму жолы" : "Путь становления и развития"}
      icon="history_edu"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Кафедра туралы" : "О кафедре" },
        { label: locale === "kk" ? "Тарих" : "История" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="history_edu" locale={locale} />
      )}
    </ArticleLayout>
  );
}
