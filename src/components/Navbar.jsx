"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DEFAULT_LOCALE,
  localizePath,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

function normalizeRoutePath(path) {
  const stripped = stripLocalePrefix(path || "/");
  return stripped.length > 1 ? stripped.replace(/\/+$/, "") : "/";
}

function isLinkActive(pathname, href, locale = DEFAULT_LOCALE) {
  if (!pathname) return false;
  const current = normalizeRoutePath(pathname);
  const target = normalizeRoutePath(localizePath(href, locale));
  if (target === "/") {
    return current === "/";
  }
  return current === target || current.startsWith(`${target}/`);
}

export default function Navbar({ profile, locale = DEFAULT_LOCALE }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const localizedProfile = getLocalizedContent(locale).profile;
  const ui = getUiDictionary(locale);
  const brandHandle = profile?.brand_handle || localizedProfile.brand_handle;

  const navLinks = [
    { key: "home", label: ui.navbar.links.home, href: "/" },
    { key: "projects", label: ui.navbar.links.projects, href: "/projects" },
    { key: "experience", label: ui.navbar.links.experience, href: "/experience" },
    { key: "contact", label: ui.navbar.links.contact, href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label={ui.navbar.ariaLabel}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14"
      >
        <Link
          href={localizePath("/", locale)}
          className="inline-flex items-center min-h-[44px] md:min-h-9 text-sm font-semibold tracking-tight rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {brandHandle}
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href, locale);
            const localizedHref = localizePath(link.href, locale);
            return (
              <Button
                key={link.key}
                variant="ghost"
                size="sm"
                className={
                  active
                    ? "text-primary font-semibold bg-primary/10 hover:bg-primary/15 hover:text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }
                asChild
              >
                <Link
                  href={localizedHref}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </Button>
            );
          })}
          <Separator orientation="vertical" className="h-5 mx-2" />
          <div className="flex items-center gap-1.5">
            <LanguageToggle locale={locale} variant="navbar" />
            <ThemeToggle locale={locale} />
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle locale={locale} />
          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            aria-label={
              mobileOpen ? ui.navbar.closeMenuLabel : ui.navbar.openMenuLabel
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-background border-t border-border"
        >
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => {
              const active = isLinkActive(pathname, link.href, locale);
              const localizedHref = localizePath(link.href, locale);
              return (
                <Button
                  key={link.key}
                  variant="ghost"
                  className={
                    active
                      ? "w-full justify-start min-h-[44px] text-primary font-semibold bg-primary/10"
                      : "w-full justify-start min-h-[44px]"
                  }
                  asChild
                >
                  <Link
                    href={localizedHref}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </Button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-border flex items-center justify-between gap-3 py-1">
              <span className="text-xs font-mono text-muted-foreground">
                {ui.languageToggle.groupAriaLabel}
              </span>
              <LanguageToggle locale={locale} variant="navbar" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}