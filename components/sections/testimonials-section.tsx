import { Quote } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/site-content";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <Container>
        <AnimatedSection>
          <SectionHeading
            eyebrow="Testimonials"
            title="Confidence built through responsive, transparent support."
            description="A premium service experience matters most when the decisions are important. These client impressions reflect that focus."
            align="center"
          />
        </AnimatedSection>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.08}>
              <article className="section-card h-full rounded-[2rem] border border-slate-200/70 bg-[var(--surface)] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--navy-950)] text-[var(--gold-400)]">
                  <Quote className="h-5 w-5" />
                </div>
                <p className="mt-6 text-base leading-8 text-[var(--slate-700)]">“{testimonial.quote}”</p>
                <div className="mt-8">
                  <p className="text-base font-semibold text-[var(--navy-950)]">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-[var(--slate-700)]">{testimonial.detail}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

