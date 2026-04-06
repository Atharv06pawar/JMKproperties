import { Container } from "@/components/ui/container";
import { business, navigationLinks } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--navy-950)] py-14 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.9fr]">
          <div>
            <p className="text-2xl font-semibold">{business.name}</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
              Premium real estate guidance for buyers, sellers, and investors looking for clarity in
              Mysuru’s evolving property market.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--gold-400)]">
              Quick Links
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              {navigationLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--gold-400)]">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>{business.location}</p>
              <a href={business.phoneHref} className="block transition-colors hover:text-white">
                {business.phone}
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="block transition-colors hover:text-white"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/50">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
