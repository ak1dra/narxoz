import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { getLocale } from "@/lib/get-locale";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mil.narxoz.kz"),
  title: {
    default: "Военная кафедра — Университет Нархоз",
    template: "%s · Военная кафедра Нархоз",
  },
  description:
    "Военная кафедра Университета Нархоз — подготовка офицеров запаса, условия поступления, преподавательский состав и контакты.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Военная кафедра — Университет Нархоз",
    title: "Военная кафедра — Университет Нархоз",
    description:
      "Военная кафедра Университета Нархоз — подготовка офицеров запаса, условия поступления, преподавательский состав и контакты.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-surface font-body text-on-surface">
        {children}
      </body>
    </html>
  );
}
