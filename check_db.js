const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const t = await prisma.teacher.count()
  const c = await prisma.contact.count()
  const p = await prisma.pageContent.count()
  console.log(`[DB STATUS] Teachers: ${t}, Contacts: ${c}, Content: ${p}`)
}
main().catch(console.error).finally(() => prisma.$disconnect())
