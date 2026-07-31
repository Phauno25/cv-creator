import type { WorkExperience } from "@/lib/cv-data";
import { SectionTitle } from "./cv-section-title";
import { BriefcaseBusinessIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { getInitials } from "@/lib/utils";
import { Badge } from "../ui/badge";

export function CVExperienceSection({
  workExperiences,
}: {
  workExperiences: WorkExperience[];
}) {
  return (
    <section aria-labelledby="experience-heading">
      <SectionTitle
        id="experience-heading"
        icon={BriefcaseBusinessIcon}
        className="text-(--cv-body-title) bg-(--cv-body-title-bg) [font-family:var(--cv-font-headings)] p-2"
      >
        Experiencia laboral
      </SectionTitle>

      {workExperiences.length > 0 ? (
        <div className="flex flex-col">
          {workExperiences.map((experience) => {
            const bullets = experience.bullets
              .map((bullet) => bullet.trim())
              .filter(Boolean);

            return (
              <article
                key={experience.id}
                className="break-inside-avoid border-b border-(--cv-body-text)/20 py-5 first:pt-0 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-3">
                  <Avatar className="size-8 shrink-0 rounded-md bg-(--cv-body-bg) [font-family:var(--cv-font-headings)]">
                    <AvatarImage
                      src={experience.logoUrl}
                      alt={
                        experience.company
                          ? `Logo de ${experience.company}`
                          : "Logo de la empresa"
                      }
                      className="object-contain p-0.5 border-none"
                    />
                    <AvatarFallback className="rounded-md bg-(--cv-body-item-subtitle) text-[0.55rem] font-extrabold text-(--cv-body-bg) [font-family:var(--cv-font-headings)]">
                      {getInitials(experience.company) || "EX"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                      <div>
                        <h3 className="text-[0.75rem] leading-snug font-bold text-(--cv-body-item-title) [font-family:var(--cv-font-headings)]">
                          {experience.role || "Cargo sin completar"}
                        </h3>
                        <p className="mt-0.5 text-[0.67rem] font-semibold text-(--cv-body-item-subtitle) [font-family:var(--cv-font-body)]">
                          {experience.company || "Empresa sin completar"}
                        </p>
                      </div>
                      {experience.period && (
                        <Badge
                          variant="ghost"
                          className="font-semibold text-(--cv-body-item-title) [font-family:var(--cv-font-body)] p-0"
                        >
                          {experience.period}
                        </Badge>
                      )}
                    </div>

                    {experience.description && (
                      <p className="mt-2 text-[0.68rem] leading-relaxed text-(--cv-body-text) [font-family:var(--cv-font-body)]">
                        {experience.description}
                      </p>
                    )}

                    {bullets.length > 0 && (
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {bullets.map((bullet, bulletIndex) => (
                          <li
                            key={`${bullet}-${bulletIndex}`}
                            className="relative pl-3 text-[0.68rem] leading-relaxed text-(--cv-body-text) [font-family:var(--cv-font-body)] before:absolute before:top-[0.42rem] before:left-0 before:size-1 before:rounded-full before:bg-(--cv-body-item-subtitle)"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {experience.tags.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {experience.tags.map((tag) => (
                          <Badge
                            variant="outline"
                            className="border-(--cv-body-item-subtitle) text-(--cv-body-item-text) [font-family:var(--cv-font-body)]"
                            key={tag}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="text-[0.72rem] text-(--cv-body-text) [font-family:var(--cv-font-body)]">
          Sin experiencias cargadas.
        </p>
      )}
    </section>
  );
}
