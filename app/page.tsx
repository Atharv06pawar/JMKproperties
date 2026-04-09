import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ListingsSection } from "@/components/sections/listings-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhatsAppGroupSection } from "@/components/sections/whatsapp-group-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { getProperties } from "@/lib/sheets";

export default async function Home() {
  const properties = await getProperties();

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-hidden">
        <HeroSection />
        <WhatsAppGroupSection />
        <AboutSection />
        <ServicesSection />
        <ListingsSection properties={properties} />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
