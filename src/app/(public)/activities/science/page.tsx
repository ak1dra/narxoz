import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Научная деятельность",
  description: "Научно-исследовательская работа и публикации военной кафедры Нархоз.",
};

export default async function SciencePage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_science_kk" : "page_science";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Ғылыми қызмет" : "Научная деятельность"}
      subtitle={locale === "kk" ? "Зерттеу жұмыстары мен жарияланымдар" : "Исследования и публикации"}
      icon="science"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Қызмет" : "Деятельность" },
        { label: locale === "kk" ? "Ғылым" : "Наука" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="science" locale={locale} />
      )}
    </ArticleLayout>
  );
}
