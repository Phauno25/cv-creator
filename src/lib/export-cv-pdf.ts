import html2canvas from "html2canvas-pro"
import { jsPDF } from "jspdf"

import { normalizeExportFileName } from "@/lib/export-file-name"

const CV_DOCUMENT_ID = "cv-preview-document"
const A4_WIDTH_PX = 832
const A4_WIDTH_MM = 210
const A4_HEIGHT_MM = 297

function waitForImages(element: HTMLElement) {
  const images = Array.from(element.querySelectorAll("img"))

  return Promise.all(
    images.map((image) => {
      if (image.complete) return Promise.resolve()

      return new Promise<void>((resolve) => {
        image.addEventListener("load", () => resolve(), { once: true })
        image.addEventListener("error", () => resolve(), { once: true })
      })
    }),
  )
}

function createExportClone(source: HTMLElement) {
  const host = document.createElement("div")
  const clone = source.cloneNode(true) as HTMLElement

  host.setAttribute("aria-hidden", "true")
  clone.removeAttribute("id")
  Object.assign(host.style, {
    position: "fixed",
    top: "0",
    left: `-${A4_WIDTH_PX * 2}px`,
    width: `${A4_WIDTH_PX}px`,
    pointerEvents: "none",
  })

  Object.assign(clone.style, {
    width: `${A4_WIDTH_PX}px`,
    maxWidth: "none",
    margin: "0",
    boxShadow: "none",
  })

  host.append(clone)
  document.body.append(host)

  return { clone, host }
}

export async function exportCvToPdf(fileName: string) {
  const source = document.getElementById(CV_DOCUMENT_ID)

  if (!source) {
    throw new Error("No se encontró la vista previa del currículum.")
  }

  const { clone, host } = createExportClone(source)

  try {
    await document.fonts.ready
    await waitForImages(clone)

    const canvas = await html2canvas(clone, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      logging: false,
      imageTimeout: 15000,
      width: A4_WIDTH_PX,
      windowWidth: 1280,
    })

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    })
    const imageData = canvas.toDataURL("image/jpeg", 0.96)
    const imageHeightMm = (canvas.height * A4_WIDTH_MM) / canvas.width
    const pageCount = Math.max(1, Math.ceil(imageHeightMm / A4_HEIGHT_MM))

    for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
      if (pageIndex > 0) pdf.addPage()

      pdf.addImage(
        imageData,
        "JPEG",
        0,
        -(pageIndex * A4_HEIGHT_MM),
        A4_WIDTH_MM,
        imageHeightMm,
        undefined,
        "FAST",
      )
    }

    pdf.save(normalizeExportFileName(fileName, "pdf"))
  } finally {
    host.remove()
  }
}
