import { ArrowRight, MapPin, Phone } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { business, trustHighlights } from "@/data/site-content";

export function HeroSection() {
  return (
    <section id="home" className="hero-shell relative isolate overflow-hidden pb-20 pt-20 text-white sm:pb-24 sm:pt-24 lg:pb-28">
      <div className="grid-fade absolute inset-0 opacity-55" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-400)] to-transparent" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection>
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-400)]">
              Trusted Real Estate Consultant in Mysuru
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Find Your Perfect Property in Mysuru
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              JMK Properties helps buyers, sellers, and investors move with confidence through
              verified opportunities, transparent advice, and local market expertise.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-6 py-3.5 text-sm font-semibold text-[var(--navy-950)] transition-colors hover:bg-[var(--gold-400)]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
              >
                WhatsApp Inquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--gold-400)]" />
                {business.location}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-400)]" />
              <span>{business.category}</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 shadow-[0_35px_90px_rgba(6,16,32,0.35)] sm:p-8">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[rgba(201,166,107,0.18)] blur-3xl" />
              <div className="absolute -bottom-14 -left-12 h-32 w-32 rounded-full bg-[rgba(255,255,255,0.08)] blur-3xl" />

              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--gold-400)]">
                  Premium Assistance
                </p>
                <h2 className="mt-4 text-2xl font-semibold">A calmer way to navigate real estate decisions.</h2>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  Clear communication, curated shortlists, and practical local insight built for
                  serious buyers and sellers.
                </p>

                <div className="mt-8 grid gap-4">
                  {trustHighlights.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-[1.5rem] border border-white/[0.12] bg-[rgba(255,255,255,0.08)] p-5"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(201,166,107,0.16)] text-[var(--gold-400)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-semibold">{item.title}</h3>
                            <p className="mt-1 text-sm leading-6 text-white/70">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
