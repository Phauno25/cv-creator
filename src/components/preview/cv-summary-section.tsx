import { FileTextIcon } from "lucide-react";
import { SectionTitle } from "./cv-section-title";

export function CVSummarySection({ summary }: { summary: string }) {
  const summaryParagraphs = summary
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section aria-labelledby="summary-heading" className="mb-7">
      <SectionTitle
        id="summary-heading"
        icon={FileTextIcon}
        className="text-(--cv-body-title) bg-(--cv-body-title-bg) p-2"
      >
        Sobre mí
      </SectionTitle>
      {summaryParagraphs.length > 0 ? (
        <div className=" [font-family:var(--cv-font-body)] flex flex-col gap-2.5 text-[0.72rem] leading-[1.7] text-(--cv-body-text)">
          {summaryParagraphs.map((paragraph, index) => (
            <p key={`${paragraph}-${index}`}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <p className="text-[0.72rem] [font-family:var(--cv-font-body)] text-(--cv-body-text)">Sin completar</p>
      )}
    </section>
  );
}
