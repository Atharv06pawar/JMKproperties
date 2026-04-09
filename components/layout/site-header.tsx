"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { business, navigationLinks } from "@/data/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(8,23,45,0.9)] backdrop-blur-xl">
      <Container className="relative">
        <div className="flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="gold-ring flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] text-sm font-semibold text-[var(--gold-400)]">
              JMK
            </div>
            <div>
              <p className="text-base font-semibold tracking-wide text-white">{business.name}</p>
              <p className="text-xs uppercase tracking-[0.24em] text-white/60">{business.location}</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-[var(--gold-400)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold-500)] px-5 py-3 text-sm font-semibold text-[var(--navy-950)] shadow-[0_14px_40px_rgba(201,166,107,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[var(--gold-400)] hover:shadow-[0_20px_45px_rgba(201,166,107,0.36)]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="absolute left-4 right-4 top-[calc(100%-0.5rem)] rounded-[1.75rem] border border-white/10 bg-[rgba(8,23,45,0.98)] p-5 shadow-2xl lg:hidden">
            <nav className="flex flex-col gap-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-white/80 transition-colors hover:text-[var(--gold-400)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={business.phoneHref}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--gold-500)] px-5 py-3 text-sm font-semibold text-[var(--navy-950)] shadow-[0_14px_40px_rgba(201,166,107,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[var(--gold-400)] hover:shadow-[0_20px_45px_rgba(201,166,107,0.36)]"
              >
                Call Now
              </a>
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
