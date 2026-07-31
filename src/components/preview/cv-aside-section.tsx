import {
  BriefcaseBusinessIcon,
  CircleDotIcon,
  CodeXmlIcon,
  GlobeIcon,
  PaletteIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "./cv-section-title";
import { Badge } from "../ui/badge";
import type { Competencies, SocialLinks } from "@/lib/cv-data";

type CompetencyGroupProps = {
  title: string;
  items: string[];
};

function CompetencyGroup({ title, items }: CompetencyGroupProps) {
  return (
    <section className="break-inside-avoid">
      <h3 className="mb-2.5 text-[0.64rem] font-extrabold tracking-[0.12em] text-(--cv-aside-item-title) uppercase">
        {title}
      </h3>
      {items.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item) => (
            <Badge
              variant="outline"
              key={item}
              className="[font-family:var(--cv-font-body)] border-(--cv-aside-text) bg-transparent text-(--cv-aside-text)"
            >
              {item}
            </Badge>
          ))}
        </div>
      ) : (
        <p className="text-[0.65rem] text-(--cv-aside-text)">Sin completar</p>
      )}
    </section>
  );
}

type SocialLinkProps = {
  icon: LucideIcon;
  label: string;
  value: string;
};

function SocialLink({ icon: Icon, label, value }: SocialLinkProps) {
  if (!value) return null;

  return (
    <a
      href={value}
      target="_blank"
      rel="noreferrer"
      className="group flex min-w-0 items-center gap-2 text-[0.65rem] text-(--cv-aside-text)"
    >
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-(--cv-aside-title) text-(--cv-aside-bg)">
        <Icon aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-(--cv-aside-item-title)">
          {label}
        </span>
        <span className="block truncate group-hover:text-(--cv-aside-title)">
          {value.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </span>
    </a>
  );
}

export function CVAsideSection({
  competencies,
  socialLinks,
}: {
  competencies: Competencies;
  socialLinks: SocialLinks;
}) {
  return (
    <aside className="flex h-full flex-col justify-start gap-7 self-stretch bg-(--cv-aside-bg) px-7 py-7 sm:px-9 sm:py-8 md:px-5">
      <section aria-labelledby="competencies-heading">
        <SectionTitle
          id="competencies-heading"
          icon={ZapIcon}
          className="p-2 text-(--cv-aside-title)"
        >
          Competencias
        </SectionTitle>
        <div className="flex flex-col gap-5">
          <CompetencyGroup title="Skills" items={competencies.skills} />
          <CompetencyGroup title="Tools & Tech" items={competencies.tools} />
          <CompetencyGroup title="Idiomas" items={competencies.languages} />
        </div>
      </section>

      <section aria-labelledby="links-heading">
        <SectionTitle
          id="links-heading"
          icon={GlobeIcon}
          className="p-2 text-(--cv-aside-title)"
        >
          Perfil online
        </SectionTitle>
        <div className="flex flex-col gap-3">
          <SocialLink
            icon={CodeXmlIcon}
            label="GitHub"
            value={socialLinks.github}
          />
          <SocialLink
            icon={BriefcaseBusinessIcon}
            label="LinkedIn"
            value={socialLinks.linkedin}
          />
          <SocialLink
            icon={PaletteIcon}
            label="Behance"
            value={socialLinks.behance}
          />
          <SocialLink
            icon={CircleDotIcon}
            label="Dribbble"
            value={socialLinks.dribbble}
          />
        </div>
      </section>
    </aside>
  );
}
