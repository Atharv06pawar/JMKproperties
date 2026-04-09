import { MessageCircleMore } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { business } from "@/data/site-content";

export function WhatsAppGroupSection() {
  return (
    <section className="py-10 sm:py-12">
      <Container>
        <AnimatedSection>
          <div className="section-card overflow-hidden rounded-[2rem] border border-[rgba(201,166,107,0.22)] bg-[linear-gradient(135deg,#08172d,#0c2345_55%,#163860)] px-6 py-8 text-white sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <SectionHeading
                eyebrow="WhatsApp Updates"
                title="Join Our WhatsApp Group for Latest Property Updates"
                description="Get instant updates on new plots, homes, and investment opportunities in Betul."
                tone="light"
              />

              <div className="flex lg:justify-end">
                <a
                  href={business.whatsappGroupHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-6 py-3.5 text-sm font-semibold text-[var(--navy-950)] shadow-[0_18px_45px_rgba(201,166,107,0.32)] transition-all duration-300 hover:scale-105 hover:bg-[var(--gold-400)] hover:shadow-[0_24px_55px_rgba(201,166,107,0.38)]"
                >
                  <MessageCircleMore className="h-4 w-4" />
                  Join WhatsApp Group
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
