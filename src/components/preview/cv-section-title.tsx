import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  id: string;
  icon: LucideIcon;
  children: string;
  className?: string;
};

export function SectionTitle({
  id,
  icon: Icon,
  children,
  className,
}: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={cn(
        "[font-family:var(--cv-font-headings)] mb-4 flex items-center gap-2 border-b-2 border-current pb-1.5 text-[0.66rem] font-extrabold tracking-[0.18em] uppercase",
        className,
      )}
    >
      <Icon aria-hidden="true" />
      {children}
    </h2>
  );
}
