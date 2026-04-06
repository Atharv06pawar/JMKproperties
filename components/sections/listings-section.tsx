import { AnimatedSection } from "@/components/ui/animated-section";
import { Container } from "@/components/ui/container";
import { PropertyCard } from "@/components/ui/property-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SheetProperty } from "@/lib/sheets";

type ListingsSectionProps = {
  properties: SheetProperty[];
};

export function ListingsSection({ properties }: ListingsSectionProps) {
  return (
    <section id="listings" className="py-20 sm:py-24">
      <Container>
        <AnimatedSection>
          <SectionHeading
            eyebrow="Featured Listings"
            title="Curated opportunities that match modern living and smart investment goals."
            description="A premium selection of residential and investment-focused options across some of Mysuru's most desirable and high-potential locations."
          />
        </AnimatedSection>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {properties.length > 0 ? (
            properties.map((property, index) => (
              <AnimatedSection key={property.id || property.title} delay={index * 0.06}>
                <PropertyCard {...property} />
              </AnimatedSection>
            ))
          ) : (
            <p className="text-base text-[var(--slate-700)]">No properties available</p>
          )}
        </div>
      </Container>
    </section>
  );
}
