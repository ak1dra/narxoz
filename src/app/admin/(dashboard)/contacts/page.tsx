import { prisma } from "@/lib/prisma";
import { ContactsAdmin } from "@/components/admin/ContactsAdmin";

export default async function AdminContactsPage() {
  const contacts = await prisma.contact.findMany();

  return <ContactsAdmin contacts={contacts} />;
}
