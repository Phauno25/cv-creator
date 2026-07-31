export type ExportFileExtension = "html" | "pdf"

export function normalizeExportFileName(
  value: string,
  extension: ExportFileExtension,
) {
  const sanitizedName = Array.from(value.trim())
    .map((character) => (character.charCodeAt(0) < 32 ? "_" : character))
    .join("")
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/[. ]+$/g, "")
  const baseName = sanitizedName.replace(/\.(?:html|pdf)$/i, "") || "CV"

  return `${baseName}.${extension}`
}
