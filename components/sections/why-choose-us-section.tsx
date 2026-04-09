import { ArrowRight } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { business, differentiators } from "@/data/site-content";

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-[var(--navy-950)] py-20 text-white sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why Choose JMK Real Estate?"
              description="The experience is designed to feel polished, transparent, and genuinely helpful from your first inquiry onward."
              tone="light"
            />
            <div className="mt-8">
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--gold-500)] px-6 py-3 text-sm font-semibold text-[var(--navy-950)] shadow-[0_16px_40px_rgba(201,166,107,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[var(--gold-400)] hover:shadow-[0_22px_55px_rgba(201,166,107,0.36)]"
              >
                Start Your Inquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </AnimatedSection>

          <div className="grid gap-5 md:grid-cols-2">
            {differentiators.map((item, index) => {
              const Icon = item.icon;

              return (
                <AnimatedSection key={item.title} delay={index * 0.07}>
                  <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(201,166,107,0.16)] text-[var(--gold-400)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
