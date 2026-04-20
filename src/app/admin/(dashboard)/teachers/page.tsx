import { prisma } from "@/lib/prisma";
import { TeachersAdmin } from "@/components/admin/TeachersAdmin";

export default async function AdminTeachersPage() {
  const teachers = await prisma.teacher.findMany({
    orderBy: { order: "asc" },
  });

  return <TeachersAdmin teachers={teachers} />;
}
