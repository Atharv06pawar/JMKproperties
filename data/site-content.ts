import {
  BadgeCheck,
  FileCheck,
  Handshake,
  HousePlus,
  Landmark,
  MapPinned,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export const business = {
  name: "JMK Real Estate",
  category: "Real Estate Consultant",
  location: "Betul, Madhya Pradesh",
  phone: "+91 8349026773",
  phoneHref: "tel:+918349026773",
  whatsappHref: "https://wa.me/918349026773",
  whatsappGroupHref: "#",
  mapsEmbed: "https://www.google.com/maps?q=Betul,Madhya%20Pradesh&output=embed",
};

export const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Listings", href: "#listings" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const serviceItems = [
  {
    title: "Property Buying",
    description:
      "Shortlisted residential and investment-ready options matched to your budget, location, and lifestyle goals.",
    icon: HousePlus,
  },
  {
    title: "Property Selling",
    description:
      "Strategic positioning, buyer coordination, and deal support to help you sell with clarity and confidence.",
    icon: Handshake,
  },
  {
    title: "Investment Consulting",
    description:
      "Guidance on growth corridors, plotted developments, rental demand, and long-term real estate planning.",
    icon: TrendingUp,
  },
  {
    title: "Documentation Help",
    description:
      "Step-by-step assistance with paperwork, verification, and closing formalities for smoother transactions.",
    icon: FileCheck,
  },
];

export const propertyListings = [
  
];

export const differentiators = [
  {
    title: "Local Expertise in Betul",
    description: "We understand Betul neighborhoods, pricing patterns, and the details that matter before you commit.",
    icon: MapPinned,
  },
  {
    title: "Verified Property Listings",
    description: "Every listing is filtered for trust and clarity before it reaches your shortlist.",
    icon: ShieldCheck,
  },
  {
    title: "Direct Owner Deals",
    description: "Connect quickly with serious owners and sellers to reduce delays and keep negotiations simple.",
    icon: BadgeCheck,
  },
  {
    title: "Fast Response & Support",
    description: "Quick follow-up on calls and WhatsApp so you can act before the best options disappear.",
    icon: Landmark,
  },
];

export const testimonials = [
  {
    name: "Arjun N.",
    detail: "Homebuyer, Betul",
    quote:
      "JMK Real Estate helped us focus only on genuine options, which saved us a lot of time and uncertainty.",
  },
  {
    name: "Priya S.",
    detail: "Investor, Madhya Pradesh",
    quote:
      "The guidance felt practical and transparent throughout. We had clarity on both location potential and paperwork.",
  },
  {
    name: "Rahul & Keerthi",
    detail: "Independent home purchase",
    quote:
      "From the first call to the final documents, the process felt organized, responsive, and far less stressful.",
  },
];

export const trustHighlights = [
  {
    title: "Local-first guidance",
    description: "Practical advice shaped by Betul's neighborhoods, buyer behavior, and value pockets.",
    icon: Sparkles,
  },
  {
    title: "Premium client experience",
    description: "Responsive communication, curated options, and a process designed to feel calm and clear.",
    icon: ShieldCheck,
  },
  {
    title: "Clear next steps",
    description: "Whether you are buying, selling, or investing, you get straightforward direction at every stage.",
    icon: BadgeCheck,
  },
];
