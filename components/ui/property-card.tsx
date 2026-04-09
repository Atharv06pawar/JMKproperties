"use client";

import { ArrowUpRight, MapPin } from "lucide-react";

type PropertyCardProps = {
  title: string;
  price: string;
  location: string;
  image: string;
  description?: string;
  highlight?: string;
};

export function PropertyCard({
  title,
  price,
  location,
  image,
  description,
  highlight,
}: PropertyCardProps) {
  return (
    <article className="group section-card overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white">
      <div className="relative h-64 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.src = "/images/listing-fallback.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,23,45,0.72)] via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--navy-950)]">
          {highlight || "Verified Listing"}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-[var(--navy-950)]">{title}</h3>
        <p className="mt-2 text-2xl font-semibold text-[var(--gold-500)]">{price}</p>
        <div className="mt-4 flex items-center gap-2 text-sm text-[var(--slate-700)]">
          <MapPin className="h-4 w-4 text-[var(--gold-500)]" />
          <span>{location}</span>
        </div>
        {description ? <p className="mt-4 text-sm leading-7 text-[var(--slate-700)]">{description}</p> : null}
        <a
          href="#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(8,23,45,0.1)] px-5 py-3 text-sm font-semibold text-[var(--navy-950)] transition-colors duration-300 hover:border-[var(--gold-500)] hover:bg-[rgba(201,166,107,0.08)]"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
