import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/get-locale";
import { ArticleLayout } from "@/components/ArticleLayout";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = {
  title: "Галерея",
  description: "Фотогалерея военной кафедры Университета Нархоз.",
};

export default async function GalleryPage() {
  const locale = await getLocale();
  const images = await prisma.gallery.findMany({ orderBy: { order: "asc" } });

  return (
    <ArticleLayout
      title={locale === "kk" ? "Галерея" : "Галерея"}
      subtitle={locale === "kk" ? "Кафедра өмірінен фотосуреттер" : "Фотографии из жизни кафедры"}
      icon="photo_library"
      homeLabel={locale === "kk" ? "Басты бет" : "Главная"}
      breadcrumbs={[
        { label: locale === "kk" ? "Құжаттар" : "Документы" },
        { label: locale === "kk" ? "Галерея" : "Галерея" },
      ]}
    >
      {images.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img) => (
            <figure key={img.id} className="break-inside-avoid rounded-2xl overflow-hidden bg-surface-container">
              <img
                src={img.imageUrl}
                alt={img.caption || ""}
                className="w-full object-cover"
                loading="lazy"
              />
              {img.caption && (
                <figcaption className="px-4 py-3 text-sm text-secondary">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : (
        <EmptyState icon="photo_library" locale={locale} />
      )}
    </ArticleLayout>
  );
}
