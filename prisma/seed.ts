import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient as SqlitePrismaClient } from "../src/generated/prisma/client";
import { PrismaClient as PostgresPrismaClient } from "../src/generated/prisma-pg/client";

type AppPrismaClient = SqlitePrismaClient;

function getConnectionString(): string {
  const value = process.env.DATABASE_URL;
  if (!value) {
    throw new Error("DATABASE_URL is required");
  }
  return value;
}

const connectionString = getConnectionString();

const prisma: AppPrismaClient = connectionString.startsWith("file:")
  ? new SqlitePrismaClient({
      adapter: new PrismaBetterSqlite3({
        url: connectionString.replace(/^file:/, ""),
      }),
    })
  : new PostgresPrismaClient({
      adapter: new PrismaPg({ connectionString }),
    }) as unknown as AppPrismaClient;

async function main() {
  console.log("Seeding database...");

  // ── Teachers ──────────────────────────────────────────────
  await prisma.teacher.deleteMany();

  const teachers = [
    {
      name: "Ахметов Ерлан Бауыржанович",
      rank: "Полковник",
      position: "Начальник кафедры",
      description:
        "Кандидат военных наук, профессор. Служба в рядах ВС РК более 25 лет.",
      imageUrl: "/images/teacher_5ac512ed2f.jpg",
      category: "leadership",
      order: 1,
    },
    {
      name: "Иванов Сергей Викторович",
      rank: "Подполковник",
      position: "Заместитель начальника",
      description:
        "Магистр военного управления. Координация учебного процесса и дисциплины.",
      imageUrl: "/images/teacher_ec9b10d02e.jpg",
      category: "leadership",
      order: 2,
    },
    {
      name: "Смагулов Арман Канатович",
      rank: "Майор",
      position: "Старший преподаватель",
      description: "Тактическая подготовка",
      imageUrl: "/images/teacher_bb0fe9d78d.jpg",
      category: "faculty",
      order: 1,
    },
    {
      name: "Петров Дмитрий Александрович",
      rank: "Капитан",
      position: "Преподаватель",
      description: "Огневая подготовка",
      imageUrl: "/images/teacher_47857ee089.jpg",
      category: "faculty",
      order: 2,
    },
    {
      name: "Ким Виталий Игоревич",
      rank: "Подполковник",
      position: "Старший преподаватель",
      description: "Строевая подготовка и Уставы",
      imageUrl: "/images/teacher_dded1f1588.jpg",
      category: "faculty",
      order: 3,
    },
    {
      name: "Кузнецов Олег Николаевич",
      rank: "Майор",
      position: "Преподаватель",
      description: "Военная топография",
      imageUrl: "/images/teacher_0d9d686710.jpg",
      category: "faculty",
      order: 4,
    },
  ];

  for (const t of teachers) {
    await prisma.teacher.create({ data: t });
  }
  console.log(`  ✓ ${teachers.length} teachers created`);

  // ── PageContent ───────────────────────────────────────────
  await prisma.pageContent.deleteMany();

  const contents = [
    {
      key: "home_hero_title",
      value: "Будущее стратегического лидерства",
    },
    {
      key: "home_hero_subtitle",
      value:
        "Формируем новое поколение офицеров через академическое превосходство, строгую дисциплину и передовое стратегическое образование.",
    },
    {
      key: "home_hero_badge",
      value: "Военная кафедра Нархоз",
    },
    {
      key: "about_mission_title",
      value: "Построено на фундаменте совершенства",
    },
    {
      key: "about_mission_text",
      value:
        "Наша миссия — соединить военную дисциплину с университетским критическим мышлением, готовя студентов к вызовам современной обороны.",
    },
    {
      key: "teachers_hero_title",
      value: "Структура преподавательского состава",
    },
    {
      key: "teachers_hero_subtitle",
      value:
        "Опытные офицеры и наставники, формирующие будущее поколение защитников и профессионалов.",
    },
    {
      key: "teachers_achievements_text",
      value:
        "Весь преподавательский состав цикла общевоенной подготовки имеет боевой опыт или многолетний стаж службы в регулярных частях Вооруженных Сил РК. Регулярно проходят курсы повышения квалификации в ведущих военных ВУЗах страны.",
    },
    // ── Kazakh translations (key_kk) ──
    {
      key: "home_hero_title_kk",
      value: "Стратегиялық көшбасшылықтың болашағы",
    },
    {
      key: "home_hero_subtitle_kk",
      value:
        "Академиялық үздіктік, қатаң тәртіп және озық стратегиялық білім беру арқылы офицерлердің жаңа буынын қалыптастырамыз.",
    },
    {
      key: "home_hero_badge_kk",
      value: "Нархоз әскери кафедрасы",
    },
    {
      key: "about_mission_title_kk",
      value: "Кемелдік негізінде құрылған",
    },
    {
      key: "about_mission_text_kk",
      value:
        "Біздің миссиямыз — студенттерді қазіргі қорғаныс сын-тегеуріндеріне дайындай отырып, әскери тәртіпті университеттік сыни ойлаумен біріктіру.",
    },
    {
      key: "teachers_hero_title_kk",
      value: "Оқытушылар құрамының құрылымы",
    },
    {
      key: "teachers_hero_subtitle_kk",
      value:
        "Қорғаушылар мен мамандардың болашақ буынын қалыптастыратын тәжірибелі офицерлер мен тәлімгерлер.",
    },
    {
      key: "teachers_achievements_text_kk",
      value:
        "Жалпы әскери даярлық циклінің барлық оқытушылар құрамы жауынгерлік тәжірибеге немесе ҚР Қарулы Күштерінің тұрақты бөлімдерінде көп жылдық қызмет өтілін иемденеді. Елдің жетекші әскери ЖОО-ларында біліктілікті арттыру курстарынан үнемі өтеді.",
    },
  ];

  for (const c of contents) {
    await prisma.pageContent.create({ data: c });
  }
  console.log(`  ✓ ${contents.length} content blocks created`);

  // ── Contacts ──────────────────────────────────────────────
  await prisma.contact.deleteMany();

  const contacts = [
    {
      type: "phone",
      value: "+7 (727) 377-11-11",
      label: "Приемная комиссия",
    },
    {
      type: "phone",
      value: "+7 (727) 377-11-22",
      label: "Канцелярия кафедры",
    },
    {
      type: "email",
      value: "military@narxoz.kz",
      label: "Электронная почта",
    },
    {
      type: "address",
      value: "г. Алматы, ул. Жандосова 55, Главный корпус, каб. 315",
      label: "Главный корпус",
    },
  ];

  for (const c of contacts) {
    await prisma.contact.create({ data: c });
  }
  console.log(`  ✓ ${contacts.length} contacts created`);

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
