import {
  Columns2Icon,
  DownloadIcon,
  EyeIcon,
  FileTextIcon,
  PencilIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type CvView = "edit" | "split" | "preview";

export type TopBarProps = {
  view: CvView;
  onViewChange: (view: CvView) => void;
  onExportHtml?: () => void;
  onExportPdf?: () => void;
  isExportingHtml?: boolean;
  isExportingPdf?: boolean;
};

type ViewTabsProps = {
  view: CvView;
  onViewChange: (view: CvView) => void;
  className: string;
  listClassName?: string;
};

function ViewTabs({
  view,
  onViewChange,
  className,
  listClassName,
}: ViewTabsProps) {
  function handleViewChange(nextView: string) {
    if (nextView === "edit" || nextView === "split" || nextView === "preview") {
      onViewChange(nextView);
    }
  }

  return (
    <Tabs value={view} onValueChange={handleViewChange} className={className}>
      <TabsList aria-label="Vista del currículum" className={listClassName}>
        <TabsTrigger value="edit" className="p-2">
          <PencilIcon data-icon="inline-start" />
          Editor
        </TabsTrigger>
        <TabsTrigger value="split" className="p-2">
          <Columns2Icon data-icon="inline-start" />
          Split
        </TabsTrigger>
        <TabsTrigger value="preview" className="p-2">
          <EyeIcon data-icon="inline-start" />
          Vista Previa
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export function TopBar({
  view,
  onViewChange,
  onExportHtml,
  onExportPdf,
  isExportingHtml = false,
  isExportingPdf = false,
}: TopBarProps) {
  return (
    <header className="sticky bg-sidebar top-0 flex justify-between shrink-0 flex-wrap items-center gap-2 border-b px-3 py-2 backdrop-blur-sm sm:gap-3 sm:px-5 md:min-h-15 md:flex-nowrap md:py-0">
      <div className="mr-1 flex shrink-0 items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
          <FileTextIcon aria-hidden="true" />
        </span>
        <div className="leading-none">
          <p className="text-sm font-extrabold tracking-[0.08em] uppercase">
            CV <span className="text-primary">CREATOR</span>
          </p>
          <p className="mt-1 hidden text-[0.62rem] text-muted-foreground xl:block">
            Editor profesional
          </p>
        </div>
      </div>

      <ViewTabs
        view={view}
        onViewChange={onViewChange}
        className="hidden md:flex w-full justify-center"
        listClassName="bg-card gap-2"
      />
      <div
        role="group"
        aria-label="Acciones del currículum"
        className="w-fit flex items-center gap-1.5 sm:gap-2"
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onExportHtml}
          disabled={isExportingHtml}
          aria-label={
            isExportingHtml
              ? "Generando currículum en HTML"
              : "Exportar currículum como HTML"
          }
        >
          <DownloadIcon data-icon="inline-start" />
          <span className="hidden lg:inline">
            {isExportingHtml ? "Generando HTML..." : "Exportar HTML"}
          </span>
        </Button>

        <Button
          type="button"
          size="sm"
          onClick={onExportPdf}
          disabled={isExportingPdf}
          aria-label={
            isExportingPdf
              ? "Generando currículum en PDF"
              : "Exportar currículum como PDF"
          }
        >
          <DownloadIcon data-icon="inline-start" />
          <span className="hidden sm:inline">
            {isExportingPdf ? "Generando PDF..." : "Descargar CV"}
          </span>
        </Button>
      </div>

      <ViewTabs
        view={view}
        onViewChange={onViewChange}
        className="basis-full md:hidden"
        listClassName="w-full"
      />
    </header>
  );
}
