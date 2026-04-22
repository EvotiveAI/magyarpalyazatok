"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-40 w-full">
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <div
          className={cn(
            "pointer-events-auto relative flex h-14 items-center justify-between gap-3 rounded-full bg-cta pl-4 pr-2 text-white transition-all duration-300 sm:h-16 sm:pl-6 sm:pr-2.5",
            "ring-1 ring-inset ring-white/10",
            scrolled ? "shadow-elevated" : "shadow-card",
          )}
        >
          <Link
            href="/"
            aria-label={siteConfig.name}
            className="font-display text-lg tracking-tight text-white"
          >
            <span className="font-medium">
              Magyar <span className="text-white/65">Pályázatok</span>
            </span>
          </Link>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
            aria-label="Fő menü"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button
              asChild
              size="sm"
              className="hidden bg-white text-cta shadow-soft hover:bg-white/95 sm:inline-flex"
            >
              <Link href="/varolista">Felkerülök a várólistára</Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "pointer-events-auto mt-2 overflow-hidden rounded-3xl border border-border/70 bg-background/95 shadow-elevated backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out lg:hidden",
            open
              ? "max-h-[480px] opacity-100"
              : "max-h-0 border-transparent opacity-0 shadow-none",
          )}
        >
          <nav className="flex flex-col gap-1 p-3" aria-label="Mobil menü">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-3 py-3 text-base text-foreground hover:bg-subtle"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 border-t border-border/70 pt-3">
              <Button
                asChild
                className="w-full bg-cta text-cta-foreground hover:bg-cta/90"
                size="md"
                onClick={() => setOpen(false)}
              >
                <Link href="/varolista">Felkerülök a várólistára</Link>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
