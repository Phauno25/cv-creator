import { useEffect, useState } from "react";
import { TriangleAlertIcon } from "lucide-react";

import { EditorPreviewLayout } from "@/components/editor-preview-layout";
import { TopBar } from "@/components/top-bar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useCvViewHistory } from "@/hooks/use-cv-view-history";
import type { CvDocument } from "@/lib/cv-data";
import { exportCvToHtml } from "@/lib/export-cv-html";
import { exportCvToPdf } from "@/lib/export-cv-pdf";
import { loadCvDocument, saveCvDocument } from "@/lib/cv-storage";
import type { CvThemeVersion } from "@/lib/cv-themes";

function App() {
  const { view, navigateToView } = useCvViewHistory();
  const [isExportingHtml, setIsExportingHtml] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isWebPdfWarningOpen, setIsWebPdfWarningOpen] = useState(false);
  const [previewVersion, setPreviewVersion] = useState<CvThemeVersion>("pdf");
  const [cvDocument, setCvDocument] = useState<CvDocument>(loadCvDocument);

  const {
    personalDetails,
    summary,
    workExperiences,
    competencies,
    socialLinks,
    settings,
  } = cvDocument;

  useEffect(() => {
    saveCvDocument(cvDocument);
  }, [cvDocument]);

  useEffect(() => {
    document.title = settings.pageTitle.trim() || "CV creator";
  }, [settings.pageTitle]);

  function updateDocument<Key extends keyof CvDocument>(
    key: Key,
    value: CvDocument[Key],
  ) {
    setCvDocument((currentDocument) => ({
      ...currentDocument,
      [key]: value,
    }));
  }

  async function handleExportPdf() {
    if (isExportingPdf) return;

    setIsExportingPdf(true);

    try {
      await exportCvToPdf(settings.pdfFileName);
    } catch (error) {
      console.error("No se pudo exportar el currículum como PDF.", error);
      const errorMessage =
        error instanceof Error && error.message
          ? `\n\nDetalle: ${error.message}`
          : "";

      window.alert(`No se pudo generar el PDF.${errorMessage}`);
    } finally {
      setIsExportingPdf(false);
    }
  }

  function handlePdfDownloadRequest() {
    if (previewVersion === "web") {
      setIsWebPdfWarningOpen(true);
      return;
    }

    void handleExportPdf();
  }

  function handleWebPdfConfirmation() {
    setIsWebPdfWarningOpen(false);
    void handleExportPdf();
  }

  async function handleExportHtml() {
    if (isExportingHtml) return;

    setIsExportingHtml(true);

    try {
      await exportCvToHtml(settings.pdfFileName, settings.pageTitle);
    } catch (error) {
      console.error("No se pudo exportar el currículum como HTML.", error);
      const errorMessage =
        error instanceof Error && error.message
          ? `\n\nDetalle: ${error.message}`
          : "";

      window.alert(`No se pudo generar el HTML.${errorMessage}`);
    } finally {
      setIsExportingHtml(false);
    }
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-background">
      <TopBar
        view={view}
        onViewChange={navigateToView}
        onExportHtml={handleExportHtml}
        onExportPdf={handlePdfDownloadRequest}
        isExportingHtml={isExportingHtml}
        isExportingPdf={isExportingPdf}
      />
      <EditorPreviewLayout
        view={view}
        personalDetails={personalDetails}
        onPersonalDetailsChange={(value) =>
          updateDocument("personalDetails", value)
        }
        summary={summary}
        onSummaryChange={(value) => updateDocument("summary", value)}
        workExperiences={workExperiences}
        onWorkExperiencesChange={(value) =>
          updateDocument("workExperiences", value)
        }
        competencies={competencies}
        onCompetenciesChange={(value) => updateDocument("competencies", value)}
        socialLinks={socialLinks}
        onSocialLinksChange={(value) => updateDocument("socialLinks", value)}
        settings={settings}
        onSettingsChange={(value) => updateDocument("settings", value)}
        previewVersion={previewVersion}
        onPreviewVersionChange={setPreviewVersion}
      />

      <AlertDialog
        open={isWebPdfWarningOpen}
        onOpenChange={setIsWebPdfWarningOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <TriangleAlertIcon aria-hidden="true" />
            </AlertDialogMedia>
            <AlertDialogTitle>
              ¿Descargar la versión web como PDF?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Estás por descargar tu CV como PDF usando la versión optimizada
              para web. Esto no es recomendable si querés imprimirlo: los
              colores podrían perder legibilidad en papel o consumir mucha
              tinta. Te recomendamos seleccionar la <strong>Versión PDF</strong>
              .
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Volver</AlertDialogCancel>
            <AlertDialogAction onClick={handleWebPdfConfirmation}>
              Imprimir de todos modos
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default App;
