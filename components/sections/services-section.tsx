import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { serviceItems } from "@/data/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <Container>
        <AnimatedSection>
          <SectionHeading
            eyebrow="Services"
            title="Focused support across every stage of the property journey."
            description="From discovery to closing, each service is designed to reduce friction, improve confidence, and create a smoother client experience."
            align="center"
          />
        </AnimatedSection>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceItems.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.07}>
              <ServiceCard {...service} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

