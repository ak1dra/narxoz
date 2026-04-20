import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Документы",
  description: "Нормативные документы и материалы военной кафедры Нархоз.",
};

export default async function DocumentsPage() {
  const locale = await getLocale();
  const docs = await prisma.documentFile.findMany();

  const grouped = docs.reduce<Record<string, typeof docs>>((acc, doc) => {
    const cat = doc.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(doc);
    return acc;
  }, {});

  return (
    <ArticleLayout
      title={locale === "kk" ? "Құжаттар" : "Документы"}
      subtitle={locale === "kk" ? "Нормативтік құжаттар мен материалдар" : "Нормативные документы и материалы"}
      icon="folder_open"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Құжаттар" : "Документы" },
      ]}
    >
      {docs.length > 0 ? (
        <div className="space-y-8">
          {Object.entries(grouped).map(([category, files]) => (
            <div key={category}>
              <h2 className="text-xl font-bold font-headline mb-4 text-on-surface">{category}</h2>
              <div className="space-y-2">
                {files.map((file) => (
                  <a
                    key={file.id}
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-surface-container hover:bg-surface-container-high hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <span className="material-symbols-outlined text-primary text-xl">description</span>
                    <span className="text-on-surface font-medium group-hover:text-primary transition-colors">
                      {file.title}
                    </span>
                    <span className="material-symbols-outlined text-slate-400 ml-auto text-lg">download</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon="folder_open" locale={locale} />
      )}
    </ArticleLayout>
  );
}
