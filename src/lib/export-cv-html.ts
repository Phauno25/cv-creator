import { normalizeExportFileName } from "@/lib/export-file-name"

const CV_DOCUMENT_ID = "cv-preview-document"
const ALLOWED_LINK_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"])

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  )
}

function makeCssUrlsAbsolute(css: string, baseUrl: string) {
  return css.replace(
    /url\((['"]?)([^'")]+)\1\)/g,
    (match, _quote: string, rawUrl: string) => {
      const url = rawUrl.trim()
      if (/^(?:data:|blob:|https?:|\/\/|#)/i.test(url)) return match

      try {
        return `url("${new URL(url, baseUrl).href.replace(/"/g, "%22")}")`
      } catch {
        return match
      }
    },
  )
}

function collectDocumentCss() {
  return Array.from(document.styleSheets)
    .flatMap((styleSheet) => {
      try {
        const css = Array.from(styleSheet.cssRules, (rule) => rule.cssText).join(
          "\n",
        )

        return [makeCssUrlsAbsolute(css, styleSheet.href ?? document.baseURI)]
      } catch {
        return []
      }
    })
    .join("\n")
}

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener("load", () => resolve(String(reader.result)), {
      once: true,
    })
    reader.addEventListener("error", () => reject(reader.error), { once: true })
    reader.readAsDataURL(blob)
  })
}

async function loadImageAsDataUrl(url: string) {
  if (url.startsWith("data:")) return url

  try {
    const response = await fetch(url, { credentials: "same-origin" })
    if (!response.ok) return null

    const blob = await response.blob()
    if (!blob.type.startsWith("image/")) return null

    return await blobToDataUrl(blob)
  } catch {
    return null
  }
}

async function inlineImages(source: HTMLElement, clone: HTMLElement) {
  const sourceImages = Array.from(source.querySelectorAll("img"))
  const cloneImages = Array.from(clone.querySelectorAll("img"))
  const imageCache = new Map<string, Promise<string | null>>()

  await Promise.all(
    cloneImages.map(async (cloneImage, index) => {
      const sourceImage = sourceImages[index]
      const sourceUrl = sourceImage?.currentSrc || sourceImage?.src
      if (!sourceUrl) return

      let dataUrlPromise = imageCache.get(sourceUrl)
      if (!dataUrlPromise) {
        dataUrlPromise = loadImageAsDataUrl(sourceUrl)
        imageCache.set(sourceUrl, dataUrlPromise)
      }

      const dataUrl = await dataUrlPromise
      cloneImage.removeAttribute("srcset")
      cloneImage.setAttribute("src", dataUrl ?? sourceUrl)
    }),
  )
}

function sanitizeLinks(clone: HTMLElement) {
  for (const link of clone.querySelectorAll<HTMLAnchorElement>("a[href]")) {
    const href = link.getAttribute("href")
    if (!href) continue

    try {
      const url = new URL(href, document.baseURI)
      if (!ALLOWED_LINK_PROTOCOLS.has(url.protocol)) {
        link.removeAttribute("href")
        link.removeAttribute("target")
        continue
      }

      link.setAttribute("href", url.href)
      if (link.target === "_blank") link.setAttribute("rel", "noreferrer noopener")
    } catch {
      link.removeAttribute("href")
      link.removeAttribute("target")
    }
  }
}

function createHtmlDocument(
  source: HTMLElement,
  css: string,
  title: string,
  bodyBackground: string,
) {
  const clone = source.cloneNode(true) as HTMLElement
  const rootClasses = document.documentElement.classList.contains("dark")
    ? ' class="dark"'
    : ""

  sanitizeLinks(clone)

  const exportCss = `
    html { background: ${bodyBackground || "#ffffff"}; }
    body {
      margin: 0;
      min-width: 20rem;
      background: ${bodyBackground || "#ffffff"};
    }
    .cv-export-root {
      width: 100%;
      min-height: 100vh;
    }
    #${CV_DOCUMENT_ID} {
      width: 100%;
      max-width: 52rem;
      margin: 0 auto;
      box-shadow: none;
    }
    @media print {
      @page { size: A4; margin: 0; }
      html, body, .cv-export-root { background: transparent; }
      #${CV_DOCUMENT_ID} { max-width: none; min-height: 297mm; }
    }
  `
  const safeCss = `${css}\n${exportCss}`.replace(/<\/style/gi, "<\\/style")

  return `<!doctype html>
<html lang="es"${rootClasses}>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <style>${safeCss}</style>
  </head>
  <body>
    <main class="cv-export-root">${clone.outerHTML}</main>
  </body>
</html>`
}

function downloadHtml(html: string, fileName: string) {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")

  link.href = url
  link.download = fileName
  link.hidden = true
  document.body.append(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function exportCvToHtml(fileName: string, pageTitle: string) {
  const source = document.getElementById(CV_DOCUMENT_ID)
  if (!source) {
    throw new Error("No se encontró la vista previa del currículum.")
  }

  const bodyBackground = getComputedStyle(source)
    .getPropertyValue("--cv-body-bg")
    .trim()
  const clone = source.cloneNode(true) as HTMLElement
  await inlineImages(source, clone)

  const title =
    pageTitle.trim() || source.querySelector("h1")?.textContent?.trim() || "CV"
  const html = createHtmlDocument(
    clone,
    collectDocumentCss(),
    title,
    bodyBackground,
  )

  downloadHtml(html, normalizeExportFileName(fileName, "html"))
}
