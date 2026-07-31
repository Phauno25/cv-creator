import { EditorPanel } from "@/components/editor/editor-panel";
import { CvPreview } from "@/components/preview/cv-preview";
import type { CvView } from "@/components/top-bar";
import type {
  Competencies,
  CvSettings,
  PersonalDetails,
  SocialLinks,
  WorkExperience,
} from "@/lib/cv-data";
import type { CvThemeVersion } from "@/lib/cv-themes";
import { cn } from "@/lib/utils";

type EditorPreviewLayoutProps = {
  view: CvView;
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
  previewVersion: CvThemeVersion;
  onPreviewVersionChange: (value: CvThemeVersion) => void;
};

export function EditorPreviewLayout({
  view,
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
  previewVersion,
  onPreviewVersionChange,
}: EditorPreviewLayoutProps) {
  return (
    <main
      className={cn(
        "grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] overflow-hidden",
        view === "split" &&
          "grid-rows-2 lg:grid-cols-[minmax(22rem,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-1",
      )}
    >
      <div
        className={cn(
          "min-h-0 overflow-hidden bg-background",
          view === "preview" && "hidden",
          view === "split" && "border-b lg:border-r lg:border-b-0",
        )}
      >
        <EditorPanel
          showSidebar={view === "edit"}
          personalDetails={personalDetails}
          onPersonalDetailsChange={onPersonalDetailsChange}
          summary={summary}
          onSummaryChange={onSummaryChange}
          workExperiences={workExperiences}
          onWorkExperiencesChange={onWorkExperiencesChange}
          competencies={competencies}
          onCompetenciesChange={onCompetenciesChange}
          socialLinks={socialLinks}
          onSocialLinksChange={onSocialLinksChange}
          settings={settings}
          onSettingsChange={onSettingsChange}
        />
      </div>

      <div
        className={cn(
          "min-h-0 overflow-hidden bg-muted/40",
          view === "edit" && "hidden",
        )}
      >
        <CvPreview
          personalDetails={personalDetails}
          summary={summary}
          workExperiences={workExperiences}
          competencies={competencies}
          socialLinks={socialLinks}
          previewVersion={previewVersion}
          onPreviewVersionChange={onPreviewVersionChange}
          noFooter={view === "split"}
        />
      </div>
    </main>
  );
}
