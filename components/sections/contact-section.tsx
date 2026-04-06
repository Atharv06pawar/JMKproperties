import { MessageCircleMore, PhoneCall } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { ContactForm } from "@/components/ui/contact-form";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { business } from "@/data/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Contact"
              title="Start the conversation and move your next property decision forward."
              description="Reach out for verified property options, selling support, investment guidance, or documentation help in Mysuru."
            />

            <div className="mt-8 grid gap-4">
              <a
                href={business.phoneHref}
                className="section-card flex items-center gap-4 rounded-[1.75rem] border border-slate-200/70 bg-white p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--navy-950)] text-[var(--gold-400)]">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-[var(--slate-700)]">Call us directly</p>
                  <p className="mt-1 text-lg font-semibold text-[var(--navy-950)]">{business.phone}</p>
                </div>
              </a>

              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="section-card flex items-center gap-4 rounded-[1.75rem] border border-slate-200/70 bg-white p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white">
                  <MessageCircleMore className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-[var(--slate-700)]">Prefer WhatsApp?</p>
                  <p className="mt-1 text-lg font-semibold text-[var(--navy-950)]">Send an instant inquiry</p>
                </div>
              </a>
            </div>

            <div className="section-card mt-8 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white">
              <div className="border-b border-slate-200/70 px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--gold-500)]">
                  Location
                </p>
                <p className="mt-2 text-xl font-semibold text-[var(--navy-950)]">{business.location}</p>
              </div>
              <div className="h-[320px]">
                <iframe
                  src={business.mapsEmbed}
                  loading="lazy"
                  className="contact-map"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="JMK Properties Location"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="section-card gold-ring rounded-[2rem] border border-[rgba(201,166,107,0.25)] bg-[var(--gold-100)] p-1">
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}

