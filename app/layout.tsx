import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jmkproperties.example"),
  title: "JMK Real Estate | Premium Real Estate Consultant in Betul",
  description:
    "Discover verified property opportunities in Betul with JMK Real Estate. Trusted guidance for buying, selling, investments, and documentation support.",
};

export const viewport: Viewport = {
  themeColor: "#08172d",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
