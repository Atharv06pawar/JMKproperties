import { BadgeCheck, MapPinned, Shield } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const featurePoints = [
  {
    title: "Mysuru market understanding",
    description: "Guidance rooted in local neighborhoods, emerging corridors, and practical buyer fit.",
    icon: MapPinned,
  },
  {
    title: "Trust-led conversations",
    description: "Straightforward advice that prioritizes the right decision over pressure or noise.",
    icon: Shield,
  },
  {
    title: "Professional follow-through",
    description: "Support that stays organized from first inquiry to documentation and closing.",
    icon: BadgeCheck,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <AnimatedSection>
            <SectionHeading
              eyebrow="About JMK"
              title="Local expertise, premium guidance, and a process you can trust."
              description="JMK Properties is built around helping clients make well-informed real estate decisions in Mysuru. Whether you are searching for a family home, a high-potential investment, or support with selling and documentation, the focus stays on clarity, transparency, and dependable execution."
            />
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <div className="section-card rounded-[2rem] border border-slate-200/70 bg-white p-6 sm:p-8">
              <div className="grid gap-5">
                {featurePoints.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-[1.5rem] border border-slate-100 bg-[var(--surface)] p-5"
                    >
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--navy-950)] text-[var(--gold-400)]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[var(--navy-950)]">{item.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-[var(--slate-700)]">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}

