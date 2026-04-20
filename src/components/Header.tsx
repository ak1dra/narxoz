"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string; icon: string }[];
};

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const nav = t("nav", locale);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const navItems: NavItem[] = [
    {
      label: nav.about,
      children: [
        { label: nav.history, href: "/about/history", icon: "history_edu" },
        { label: nav.staff, href: "/teachers", icon: "groups" },
        { label: nav.facilities, href: "/about/facilities", icon: "domain" },
      ],
    },
    {
      label: nav.activity,
      children: [
        { label: nav.news, href: "/news", icon: "newspaper" },
        { label: nav.political, href: "/activities/political", icon: "diversity_3" },
        { label: nav.science, href: "/activities/science", icon: "science" },
      ],
    },
    {
      label: nav.docs,
      children: [
        { label: nav.docsCenter, href: "/documents", icon: "folder_open" },
        { label: nav.antiCorruption, href: "/documents/anti-corruption", icon: "gavel" },
        { label: nav.uniform, href: "/documents/uniform", icon: "checkroom" },
        { label: nav.gallery, href: "/gallery", icon: "photo_library" },
      ],
    },
    { label: nav.admission, href: "/admissions" },
    { label: nav.contacts, href: "/contacts" },
  ];

  function isGroupActive(item: NavItem) {
    if (item.href) {
      return item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    }
    return item.children?.some((c) => pathname.startsWith(c.href)) ?? false;
  }

  function handleDropdownEnter(label: string) {
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  }

  function handleDropdownLeave() {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
  }

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 font-headline tracking-tight transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-md shadow-black/5"
            : "bg-white/80 backdrop-blur-xl shadow-sm"
        }`}
        style={{ height: scrolled ? 64 : 80 }}
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 h-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div
              className="relative overflow-hidden drop-shadow-sm transition-all duration-300"
              style={{ width: scrolled ? 40 : 56, height: scrolled ? 40 : 56 }}
            >
              <img
                src="/images/logo.jpg"
                alt="Логотип"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-primary uppercase"
              style={{ display: "none" }}
            >
              Narxoz
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="desktop-nav items-center gap-1">
            {navItems.map((item) => {
              const active = isGroupActive(item);

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    className={`px-4 py-2 rounded-xl text-[14px] font-medium transition-colors ${
                      active
                        ? "text-primary font-bold"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(item.label)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 rounded-xl text-[14px] font-medium transition-colors ${
                      active
                        ? "text-primary font-bold"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {item.label}
                    <span
                      className="material-symbols-outlined text-[16px] transition-transform duration-200"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
                    >
                      expand_more
                    </span>
                  </button>

                  {/* Dropdown */}
                  <div
                    className="absolute top-full left-0 pt-2 z-50 transition-all duration-200"
                    style={{
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? "translateY(0)" : "translateY(8px)",
                      visibility: isOpen ? "visible" : "hidden",
                      pointerEvents: isOpen ? "auto" : "none",
                    }}
                  >
                    <div className="bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/10 border border-slate-200/60 p-2 min-w-[240px]">
                      {item.children.map((child) => {
                        const childActive = pathname.startsWith(child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-medium transition-all ${
                              childActive
                                ? "bg-primary/10 text-primary font-bold"
                                : "text-slate-600 hover:bg-slate-50 hover:text-on-surface"
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-[18px] ${
                                childActive ? "text-primary" : "text-slate-400"
                              }`}
                            >
                              {child.icon}
                            </span>
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 shrink-0">
            <LanguageSwitcher locale={locale} />
            <Link
              href="/admissions"
              className="desktop-nav bg-primary text-on-primary px-5 py-2.5 rounded-xl text-[13px] font-bold hover:bg-primary-container transition-all shadow-lg shadow-primary/20"
            >
              {nav.apply}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
              className="mobile-only material-symbols-outlined text-secondary p-2 hover:bg-slate-100/50 rounded-xl transition-all"
            >
              {mobileOpen ? "close" : "menu"}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Nav Overlay */}
      <div
        className="mobile-only fixed inset-0 z-40 transition-opacity duration-300"
        style={{
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out"
          style={{ transform: mobileOpen ? "translateX(0)" : "translateX(100%)" }}
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-slate-100">
            <span className="font-headline font-bold text-primary text-lg">
              {nav.brand}
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="material-symbols-outlined text-secondary p-2 hover:bg-slate-100 rounded-xl"
            >
              close
            </button>
          </div>
          <div className="flex flex-col py-4 px-4 gap-0.5 overflow-y-auto max-h-[calc(100vh-64px)]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`py-3 px-4 rounded-xl text-[15px] font-medium transition-colors ${
                pathname === "/"
                  ? "text-primary bg-primary/5 font-bold"
                  : "text-secondary hover:text-primary hover:bg-slate-50"
              }`}
            >
              {nav.home}
            </Link>

            {navItems.map((item) => {
              if (!item.children) {
                const active = item.href ? pathname.startsWith(item.href) : false;
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 px-4 rounded-xl text-[15px] font-medium transition-colors ${
                      active
                        ? "text-primary bg-primary/5 font-bold"
                        : "text-secondary hover:text-primary hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openAccordion === item.label;
              const groupActive = isGroupActive(item);

              return (
                <div key={item.label}>
                  <button
                    onClick={() => setOpenAccordion(isOpen ? null : item.label)}
                    className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-[15px] font-medium transition-colors ${
                      groupActive
                        ? "text-primary font-bold"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {item.label}
                    <span
                      className="material-symbols-outlined text-[18px] transition-transform duration-200"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
                    >
                      expand_more
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-200 ease-out"
                    style={{
                      maxHeight: isOpen ? 384 : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="ml-2 mb-1 border-l-2 border-primary/10 pl-2">
                      {item.children.map((child) => {
                        const childActive = pathname.startsWith(child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center gap-3 py-2.5 px-4 rounded-xl text-[14px] font-medium transition-colors ${
                              childActive
                                ? "text-primary bg-primary/5 font-bold"
                                : "text-slate-500 hover:text-primary hover:bg-slate-50"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[16px] text-slate-400">
                              {child.icon}
                            </span>
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-4 px-2">
              <Link
                href="/admissions"
                onClick={() => setMobileOpen(false)}
                className="block bg-primary text-on-primary px-6 py-3.5 rounded-xl font-semibold text-center hover:bg-primary-container transition-all shadow-lg shadow-primary/20"
              >
                {nav.apply}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
