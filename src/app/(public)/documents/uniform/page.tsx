import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Форма одежды",
  description: "Требования к форме одежды и внешнему виду на военной кафедре Нархоз.",
};

export default async function UniformPage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_uniform_kk" : "page_uniform";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Киім нысаны" : "Форма одежды"}
      subtitle={locale === "kk" ? "Сыртқы келбетке қойылатын талаптар" : "Требования к внешнему виду"}
      icon="checkroom"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Құжаттар" : "Документы" },
        { label: locale === "kk" ? "Киім нысаны" : "Форма одежды" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="checkroom" locale={locale} />
      )}
    </ArticleLayout>
  );
}
