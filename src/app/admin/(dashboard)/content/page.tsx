import { prisma } from "@/lib/prisma";
import { ContentAdmin } from "@/components/admin/ContentAdmin";

export default async function AdminContentPage() {
  const contents = await prisma.pageContent.findMany({
    orderBy: { key: "asc" },
  });

  return <ContentAdmin contents={contents} />;
}
