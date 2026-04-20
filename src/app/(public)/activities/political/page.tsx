import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Общественно-политическая работа",
  description: "Воспитательная и общественно-политическая деятельность военной кафедры Нархоз.",
};

export default async function PoliticalPage() {
  const locale = await getLocale();
  const key = locale === "kk" ? "page_political_kk" : "page_political";
  const content = await prisma.pageContent.findUnique({ where: { key } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Қоғамдық-саяси жұмыс" : "Общественно-политическая работа"}
      subtitle={locale === "kk" ? "Тәрбие және қоғамдық іс-шаралар" : "Воспитательная и общественная деятельность"}
      icon="diversity_3"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Қызмет" : "Деятельность" },
        { label: locale === "kk" ? "Қоғамдық-саяси" : "Общественно-политическая" },
      ]}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content.value }} />
      ) : (
        <EmptyState icon="diversity_3" locale={locale} />
      )}
    </ArticleLayout>
  );
}
