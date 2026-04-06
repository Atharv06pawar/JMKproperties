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
  name: "JMK Properties",
  category: "Real Estate Consultant",
  location: "Mysuru, India",
  phone: "+91 9036074011",
  phoneHref: "tel:+919036074011",
  whatsappHref:
    "https://wa.me/919036074011?text=Hello%20JMK%20Properties%2C%20I%20would%20like%20help%20with%20a%20property%20in%20Mysuru.",
  mapsEmbed: "https://www.google.com/maps?q=Mysuru,India&output=embed",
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
  {
    title: "Elegant Villa Plot Package",
    price: "From ₹72 Lakhs",
    location: "Vijayanagar 4th Stage, Mysuru",
    image: "/images/listing-villa.svg",
    highlight: "Gated-community access",
  },
  {
    title: "Premium Family Apartment",
    price: "From ₹96 Lakhs",
    location: "Yadavagiri, Mysuru",
    image: "/images/listing-apartment.svg",
    highlight: "Move-in ready interiors",
  },
  {
    title: "High-Growth Investment Plot",
    price: "From ₹48 Lakhs",
    location: "Hebbal Growth Zone, Mysuru",
    image: "/images/listing-investment.svg",
    highlight: "Strong future appreciation",
  },
  {
    title: "Boutique Independent Home",
    price: "From ₹1.28 Cr",
    location: "Gokulam, Mysuru",
    image: "/images/listing-home.svg",
    highlight: "Premium neighborhood appeal",
  },
];

export const differentiators = [
  {
    title: "Verified Properties",
    description: "Every opportunity is filtered for stronger trust before it reaches your shortlist.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Deals",
    description: "Clear communication, realistic guidance, and no confusing surprises late in the process.",
    icon: BadgeCheck,
  },
  {
    title: "Local Expertise",
    description: "Neighborhood insight shaped by Mysuru-specific demand, pricing trends, and buyer priorities.",
    icon: MapPinned,
  },
  {
    title: "End-to-End Support",
    description: "From discovery to documentation, you have one dependable partner through the journey.",
    icon: Landmark,
  },
];

export const testimonials = [
  {
    name: "Arjun N.",
    detail: "Homebuyer, Vijayanagar",
    quote:
      "JMK Properties helped us focus only on genuine options, which saved us a lot of time and uncertainty.",
  },
  {
    name: "Priya S.",
    detail: "Investor, Mysuru",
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
    description: "Practical advice shaped by Mysuru’s neighborhoods, buyer behavior, and value pockets.",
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

