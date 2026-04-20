import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Материально-техническая база",
  description: "Учебные аудитории, полигоны и техническое оснащение военной кафедры Нархоз.",
};

export default async function FacilitiesPage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_facilities_kk" : "page_facilities";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Материалдық-техникалық база" : "Материально-техническая база"}
      subtitle={locale === "kk" ? "Оқу аудиториялары мен жабдықтар" : "Учебные аудитории и оборудование"}
      icon="domain"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Кафедра туралы" : "О кафедре" },
        { label: locale === "kk" ? "МТБ" : "МТБ" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="domain" locale={locale} />
      )}
    </ArticleLayout>
  );
}
