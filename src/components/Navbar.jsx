"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { defaultContent } from "@/lib/default-content";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/", match: "exact" },
  { label: "Projects", href: "/projects", match: "prefix" },
  { label: "Experience", href: "/experience", match: "prefix" },
  { label: "Contact", href: "/contact", match: "prefix" },
];

function isLinkActive(pathname, link) {
  if (!pathname) return false;
  if (link.match === "exact") {
    return pathname === link.href;
  }
  if (link.match === "prefix") {
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  }
  return false;
}

export default function Navbar({ profile = defaultContent.profile }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const brandHandle =
    profile?.brand_handle || defaultContent.profile.brand_handle;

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
        aria-label="Primary"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14"
      >
        <Link
          href="/"
          className="inline-flex items-center min-h-[44px] md:min-h-9 text-sm font-semibold tracking-tight rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {brandHandle}
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link);
            return (
              <Button
                key={link.href}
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
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </Button>
            );
          })}
          <Separator orientation="vertical" className="h-5 mx-2" />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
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
              const active = isLinkActive(pathname, link);
              return (
                <Button
                  key={link.href}
                  variant="ghost"
                  className={
                    active
                      ? "w-full justify-start min-h-[44px] text-primary font-semibold bg-primary/10"
                      : "w-full justify-start min-h-[44px]"
                  }
                  asChild
                >
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}