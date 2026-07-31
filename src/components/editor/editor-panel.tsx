import { useRef, useState, type CSSProperties } from "react";
import {
  BriefcaseBusinessIcon,
  FileTextIcon,
  Settings2Icon,
  SparklesIcon,
  UserIcon,
} from "lucide-react";

import { CompetenciesEditor } from "@/components/editor/competencies-editor";
import { ExtrasEditor } from "@/components/editor/extras-editor";
import { PersonalDetailsForm } from "@/components/editor/personal-details-form";
import { SummaryForm } from "@/components/editor/summary-form";
import { WorkExperienceEditor } from "@/components/editor/work-experience-editor";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import type {
  Competencies,
  CvSettings,
  PersonalDetails,
  SocialLinks,
  WorkExperience,
} from "@/lib/cv-data";

type EditorSection = {
  id: "personal" | "summary" | "experience" | "competencies" | "extras";
  label: string;
  description: string;
  icon: typeof UserIcon;
};

const editorSections: EditorSection[] = [
  {
    id: "personal",
    label: "Perfil y contacto",
    description: "Identidad, rol y datos principales",
    icon: UserIcon,
  },
  {
    id: "summary",
    label: "Sobre mí",
    description: "Tu propuesta de valor profesional",
    icon: FileTextIcon,
  },
  {
    id: "experience",
    label: "Experiencia laboral",
    description: "Roles, logros y tecnologías",
    icon: BriefcaseBusinessIcon,
  },
  {
    id: "competencies",
    label: "Competencias",
    description: "Skills, herramientas e idiomas",
    icon: SparklesIcon,
  },
  {
    id: "extras",
    label: "Enlaces y ajustes",
    description: "Redes y datos de exportación",
    icon: Settings2Icon,
  },
];

type EditorPanelProps = {
  showSidebar?: boolean;
  personalDetails: PersonalDetails;
  onPersonalDetailsChange: (value: PersonalDetails) => void;
  summary: string;
  onSummaryChange: (value: string) => void;
  workExperiences: WorkExperience[];
  onWorkExperiencesChange: (value: WorkExperience[]) => void;
  competencies: Competencies;
  onCompetenciesChange: (value: Competencies) => void;
  socialLinks: SocialLinks;
  onSocialLinksChange: (value: SocialLinks) => void;
  settings: CvSettings;
  onSettingsChange: (value: CvSettings) => void;
};

export function EditorPanel({
  showSidebar = false,
  personalDetails,
  onPersonalDetailsChange,
  summary,
  onSummaryChange,
  workExperiences,
  onWorkExperiencesChange,
  competencies,
  onCompetenciesChange,
  socialLinks,
  onSocialLinksChange,
  settings,
  onSettingsChange,
}: EditorPanelProps) {
  const [openSections, setOpenSections] = useState<string[]>(["personal"]);
  const editorPanelRef = useRef<HTMLElement>(null);

  function navigateToSection(sectionId: EditorSection["id"]) {
    setOpenSections([sectionId]);

    requestAnimationFrame(() => {
      const section = document.getElementById(`editor-${sectionId}`);
      const viewport = editorPanelRef.current?.querySelector<HTMLElement>(
        '[data-slot="scroll-area-viewport"]',
      );

      if (!section || !viewport) return;

      const sectionTop = section.getBoundingClientRect().top;
      const viewportTop = viewport.getBoundingClientRect().top;
      const targetScrollTop =
        viewport.scrollTop + sectionTop - viewportTop - 16;

      viewport.scrollTo({
        top: Math.max(0, targetScrollTop),
        behavior: "smooth",
      });
    });
  }

  return (
    <section
      ref={editorPanelRef}
      aria-label="Editor del currículum"
      className="h-full min-h-0 overflow-hidden"
    >
      <SidebarProvider
        className="h-full min-h-0 overflow-hidden"
        style={{ "--sidebar-width": "15.5rem" } as CSSProperties}
      >
        {showSidebar && (
          <Sidebar
            collapsible="none"
            aria-label="Estructura del currículum"
            className="hidden min-h-0 border-r border-sidebar-border lg:flex"
          >
            <SidebarHeader className="gap-3 px-4">
              <p className="text-xs leading-relaxed text-sidebar-foreground/70">
                Navegá y completá las secciones en el orden del documento.
              </p>
            </SidebarHeader>

            <SidebarSeparator className="mx-0" />

            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <nav aria-label="Secciones del editor">
                    <SidebarMenu className="gap-2">
                      {editorSections.map(({ id, label, icon: Icon }) => (
                        <SidebarMenuItem key={id}>
                          <SidebarMenuButton
                            type="button"
                            variant="inverted"
                            isActive={openSections.includes(id)}
                            onClick={() => navigateToSection(id)}
                          >
                            <Icon aria-hidden="true" />
                            <span>{label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </nav>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        )}

        <ScrollArea className="h-full min-h-0 min-w-0 flex-1 overflow-hidden">
          <div className="mx-auto w-full px-4 py-6 sm:px-7 sm:py-8">
            <div className="mb-7">
              <p className="mb-2 text-[0.68rem] font-bold tracking-[0.16em] text-primary uppercase">
                Editor de contenido
              </p>
              <h1 className="text-2xl font-semibold tracking-tight">
                Construí tu currículum
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Completá cada sección y revisá los cambios en tiempo real.
                Empezá por tu perfil y seguí el orden de lectura del documento.
              </p>
            </div>

            <Accordion
              multiple
              value={openSections}
              onValueChange={setOpenSections}
              className="border-t border-border/70 gap-4"
            >
              {editorSections.map(({ id, label, description, icon: Icon }) => (
                <AccordionItem
                  key={id}
                  id={`editor-${id}`}
                  value={id}
                  className="scroll-mt-4 border-primary/75 border"
                >
                  <AccordionTrigger className="py-4 px-2 hover:no-underline bg-linear-30 from-background to-secondary border-b border-border rounded-b-none">
                    <span className="flex items-center gap-3 text-left">
                      <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon />
                      </span>
                      <span>
                        <span className="block font-semibold">{label}</span>
                        <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
                          {description}
                        </span>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={"p-4"}>
                    {id === "personal" && (
                      <PersonalDetailsForm
                        value={personalDetails}
                        onChange={onPersonalDetailsChange}
                      />
                    )}
                    {id === "summary" && (
                      <SummaryForm value={summary} onChange={onSummaryChange} />
                    )}
                    {id === "experience" && (
                      <WorkExperienceEditor
                        value={workExperiences}
                        onChange={onWorkExperiencesChange}
                      />
                    )}
                    {id === "competencies" && (
                      <CompetenciesEditor
                        value={competencies}
                        onChange={onCompetenciesChange}
                      />
                    )}
                    {id === "extras" && (
                      <ExtrasEditor
                        socialLinks={socialLinks}
                        onSocialLinksChange={onSocialLinksChange}
                        settings={settings}
                        onSettingsChange={onSettingsChange}
                      />
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="flex w-full justify-start self-baseline">
            <span className="text-muted-foreground text-xs ml-4">
              Creado por{" "}
              <a
                href="https://pablocoronel.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pablo Coronel
              </a>
            </span>
          </div>
        </ScrollArea>
      </SidebarProvider>
    </section>
  );
}
