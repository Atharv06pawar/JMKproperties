import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ServiceCard({ title, description, icon: Icon }: ServiceCardProps) {
  return (
    <article className="group section-card rounded-[2rem] border border-slate-200/70 bg-white p-7 transition-transform duration-300 hover:-translate-y-1.5 hover:border-[rgba(201,166,107,0.45)]">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--navy-950)] text-[var(--gold-400)] transition-colors duration-300 group-hover:bg-[var(--gold-500)] group-hover:text-[var(--navy-950)]">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-[var(--navy-950)]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--slate-700)]">{description}</p>
    </article>
  );
}

