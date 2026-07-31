import { useEffect, useRef, useState } from "react";
import { PaletteIcon } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type {
  Competencies,
  PersonalDetails,
  SocialLinks,
  WorkExperience,
} from "@/lib/cv-data";
import {
  CUSTOM_CV_THEME_ID,
  CV_PRESET_THEMES,
  CV_THEMES,
  getCvThemeStyle,
  type CvThemeId,
  type CvThemeStyle,
  type CvThemeVersion,
} from "@/lib/cv-themes";
import { cn } from "@/lib/utils";
import CvHeaderSection from "./cv-header-section";
import { CVAsideSection } from "./cv-aside-section";
import { CVSummarySection } from "./cv-summary-section";
import { CVExperienceSection } from "./cv-experience-section";
import { createCustomThemeStyle } from "@/lib/cv-theme-customization";
import { CvThemeCustomizer } from "./cv-theme-customizer";

type CvPreviewProps = {
  personalDetails: PersonalDetails;
  summary: string;
  workExperiences: WorkExperience[];
  competencies: Competencies;
  socialLinks: SocialLinks;
  previewVersion: CvThemeVersion;
  noFooter: boolean;
  onPreviewVersionChange: (value: CvThemeVersion) => void;
};

type CvThemeStylesByVersion = Record<CvThemeVersion, CvThemeStyle>;

function createEmptyVersionStyles(): CvThemeStylesByVersion {
  return { pdf: {}, web: {} };
}

export function CvPreview({
  personalDetails,
  summary,
  workExperiences,
  competencies,
  socialLinks,
  previewVersion,
  noFooter,
  onPreviewVersionChange,
}: CvPreviewProps) {
  const [selectedTheme, setSelectedTheme] = useState<CvThemeId>("default");
  const [presetThemeStyle, setPresetThemeStyle] = useState<CvThemeStyle>({});
  const [customThemeStyles, setCustomThemeStyles] =
    useState<CvThemeStylesByVersion>(createEmptyVersionStyles);
  const [customBaseStyles, setCustomBaseStyles] =
    useState<CvThemeStylesByVersion>(createEmptyVersionStyles);
  const [customBaseTheme, setCustomBaseTheme] = useState<CvThemeId>("default");
  const customBaseRequest = useRef(0);

  useEffect(() => {
    if (selectedTheme === CUSTOM_CV_THEME_ID) return;

    let isCurrentSelection = true;

    void getCvThemeStyle(selectedTheme, previewVersion).then((style) => {
      if (isCurrentSelection) setPresetThemeStyle(style);
    });

    return () => {
      isCurrentSelection = false;
    };
  }, [previewVersion, selectedTheme]);

  const isCustomTheme = selectedTheme === CUSTOM_CV_THEME_ID;
  const customThemeStyle = customThemeStyles[previewVersion];
  const customBaseStyle = customBaseStyles[previewVersion];
  const selectedThemeStyle = isCustomTheme
    ? customThemeStyle
    : presetThemeStyle;

  function handleThemeChange(value: string | null) {
    if (!value) return;

    if (value === CUSTOM_CV_THEME_ID) {
      const hasCustomStyles = Object.values(customThemeStyles).some(
        (style) => Object.keys(style).length > 0,
      );

      if (!hasCustomStyles) {
        const request = ++customBaseRequest.current;
        const baseTheme = selectedTheme;

        setCustomBaseTheme(baseTheme);
        void Promise.all([
          getCvThemeStyle(baseTheme, "pdf"),
          getCvThemeStyle(baseTheme, "web"),
        ]).then(([pdfStyle, webStyle]) => {
          if (request !== customBaseRequest.current) return;

          const nextStyles = {
            pdf: createCustomThemeStyle(pdfStyle),
            web: createCustomThemeStyle(webStyle),
          };

          setCustomThemeStyles(nextStyles);
          setCustomBaseStyles(nextStyles);
          setSelectedTheme(CUSTOM_CV_THEME_ID);
        });

        return;
      }

      setSelectedTheme(CUSTOM_CV_THEME_ID);
      return;
    }

    customBaseRequest.current += 1;
    setSelectedTheme(value);
  }

  function handleCustomBaseThemeChange(value: string | null) {
    if (!value || value === customBaseTheme) return;

    const request = ++customBaseRequest.current;
    setCustomBaseTheme(value);

    void Promise.all([
      getCvThemeStyle(value, "pdf"),
      getCvThemeStyle(value, "web"),
    ]).then(([pdfStyle, webStyle]) => {
      if (request !== customBaseRequest.current) return;

      const nextStyles = {
        pdf: createCustomThemeStyle(pdfStyle),
        web: createCustomThemeStyle(webStyle),
      };

      setCustomThemeStyles(nextStyles);
      setCustomBaseStyles(nextStyles);
    });
  }

  function handleCustomThemeStyleChange(value: CvThemeStyle) {
    setCustomThemeStyles((currentStyles) => ({
      ...currentStyles,
      [previewVersion]: value,
    }));
  }

  function handleCustomThemeReset() {
    setCustomThemeStyles((currentStyles) => ({
      ...currentStyles,
      [previewVersion]: { ...customBaseStyle },
    }));
  }

  return (
    <section
      aria-label="Vista previa del currículum"
      className="h-full min-h-0"
    >
      <ScrollArea className="h-full">
        <div className="workspace-canvas @container min-h-full px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
          <div
            className={cn(
              "mx-auto grid w-full max-w-208 items-start gap-5",
              isCustomTheme &&
                "@min-[72rem]:max-w-288 @min-[72rem]:grid-cols-[18rem_minmax(0,52rem)]",
            )}
          >
            {isCustomTheme && (
              <CvThemeCustomizer
                value={customThemeStyle}
                version={previewVersion}
                baseTheme={customBaseTheme}
                themes={CV_PRESET_THEMES}
                onChange={handleCustomThemeStyleChange}
                onVersionChange={onPreviewVersionChange}
                onBaseThemeChange={handleCustomBaseThemeChange}
                onReset={handleCustomThemeReset}
              />
            )}

            <div>
              <div
                className={cn(
                  "mx-auto mb-3 flex max-w-208 items-center justify-between px-1",
                  isCustomTheme && "@min-[72rem]:max-w-6xl",
                )}
              >
                <p className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-foreground uppercase">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Vista previa
                </p>
                <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
                  {!isCustomTheme && (
                    <ToggleGroup
                      value={[previewVersion]}
                      variant="activeSecondary"
                      size="sm"
                      spacing={0}
                      aria-label="Versión de la vista previa"
                      onValueChange={(values) => {
                        const nextVersion = values.at(0);

                        if (nextVersion === "pdf" || nextVersion === "web") {
                          onPreviewVersionChange(nextVersion);
                        }
                      }}
                    >
                      <ToggleGroupItem value="pdf">Versión PDF</ToggleGroupItem>
                      <ToggleGroupItem value="web">Versión web</ToggleGroupItem>
                    </ToggleGroup>
                  )}

                  <Select
                    items={CV_THEMES}
                    value={selectedTheme}
                    onValueChange={handleThemeChange}
                  >
                    <SelectTrigger
                      size="sm"
                      aria-label="Tema del currículum"
                      className="min-w-40 bg-background"
                    >
                      <PaletteIcon aria-hidden="true" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent align="end" alignItemWithTrigger={false}>
                      <SelectGroup>
                        {CV_PRESET_THEMES.map((theme) => (
                          <SelectItem key={theme.value} value={theme.value}>
                            {theme.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectSeparator />
                      <SelectGroup>
                        <SelectItem value={CUSTOM_CV_THEME_ID}>
                          Personalizado
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <article
                id="cv-preview-document"
                className="cv-preview-paper mx-auto flex min-h-294 w-full max-w-208 flex-col overflow-hidden bg-(--cv-body-bg) font-sans shadow-xl ring-1 ring-border"
                style={selectedThemeStyle}
              >
                <CvHeaderSection {...personalDetails} />
                <div className="grid flex-1 items-stretch md:grid-cols-[minmax(0,1fr)_15.25rem]">
                  <main className="bg-(--cv-body-bg) px-7 py-7 sm:px-9 sm:py-8 md:border-r md:border-(--cv-body-text)/20">
                    <CVSummarySection summary={summary} />

                    <CVExperienceSection workExperiences={workExperiences} />
                  </main>

                  <CVAsideSection
                    competencies={competencies}
                    socialLinks={socialLinks}
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
        {!noFooter && (
          <div className="flex w-full justify-start ml-4 self-baseline">
            <span className="text-muted-foreground text-xs">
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
        )}
      </ScrollArea>
    </section>
  );
}
