import type { CvThemeStyle } from "@/lib/cv-themes";

export const CV_COLOR_GROUPS = [
  {
    id: "header",
    label: "Encabezado",
    variables: [
      ["--cv-header-bg", "Fondo"],
      ["--cv-header-title", "Nombre"],
      ["--cv-header-subtitle", "Subtítulo"],
      ["--cv-header-icon", "Iconos"],
      ["--cv-header-text", "Datos de contacto"],
    ],
  },
  {
    id: "body",
    label: "Contenido principal",
    variables: [
      ["--cv-body-bg", "Fondo"],
      ["--cv-body-title", "Títulos de sección"],
      ["--cv-body-title-bg", "Fondo de títulos"],
      ["--cv-body-text", "Texto general"],
      ["--cv-body-item-title", "Título de experiencia"],
      ["--cv-body-item-subtitle", "Subtítulo de experiencia"],
      ["--cv-body-item-text", "Texto de experiencia"],
    ],
  },
  {
    id: "aside",
    label: "Columna lateral",
    variables: [
      ["--cv-aside-bg", "Fondo"],
      ["--cv-aside-title", "Títulos de sección"],
      ["--cv-aside-item-title", "Títulos internos"],
      ["--cv-aside-text", "Texto general"],
    ],
  },
] as const;

export type CvColorVariable =
  (typeof CV_COLOR_GROUPS)[number]["variables"][number][0];

export const DEFAULT_CUSTOM_COLORS: Record<CvColorVariable, string> = {
  "--cv-header-bg": "#f8f7f5",
  "--cv-header-title": "#1c1c1c",
  "--cv-header-subtitle": "#1c1c1c",
  "--cv-header-icon": "#1c1c1c",
  "--cv-header-text": "#1c1c1c",
  "--cv-body-bg": "#f8f7f5",
  "--cv-body-title": "#1c1c1c",
  "--cv-body-title-bg": "#f8f7f5",
  "--cv-body-text": "#1c1c1c",
  "--cv-body-item-title": "#1c1c1c",
  "--cv-body-item-subtitle": "#1c1c1c",
  "--cv-body-item-text": "#1c1c1c",
  "--cv-aside-bg": "#f8f7f5",
  "--cv-aside-title": "#1c1c1c",
  "--cv-aside-item-title": "#1c1c1c",
  "--cv-aside-text": "#1c1c1c",
};

export const DEFAULT_CUSTOM_FONTS = {
  headings: "sans-serif",
  body: "sans-serif",
} as const;

let colorContext: CanvasRenderingContext2D | null | undefined;

function getColorContext() {
  if (colorContext !== undefined) return colorContext;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  colorContext = canvas.getContext("2d", { willReadFrequently: true });
  return colorContext;
}

function cssColorToHex(value: string, fallback: string) {
  if (/^#[\da-f]{6}$/i.test(value)) return value.toLowerCase();

  const context = getColorContext();
  if (!context) return fallback;

  context.clearRect(0, 0, 1, 1);
  context.fillStyle = fallback;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);

  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  if (alpha === 0) return fallback;

  return `#${[red, green, blue]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}

function ensureSansSerifFallback(value: string) {
  const fontFamily = value.trim();
  if (!fontFamily) return "sans-serif";
  if (/(^|,)\s*sans-serif\s*(,|$)/i.test(fontFamily)) return fontFamily;

  return `${fontFamily}, sans-serif`;
}

export function createCustomThemeStyle(style: CvThemeStyle) {
  const customStyle: CvThemeStyle = { ...style };
  const bodyBackground = cssColorToHex(
    String(style["--cv-body-bg"] ?? DEFAULT_CUSTOM_COLORS["--cv-body-bg"]),
    DEFAULT_CUSTOM_COLORS["--cv-body-bg"],
  );

  for (const group of CV_COLOR_GROUPS) {
    for (const [variable] of group.variables) {
      const fallback =
        variable === "--cv-body-title-bg"
          ? bodyBackground
          : DEFAULT_CUSTOM_COLORS[variable];

      customStyle[variable] = cssColorToHex(
        String(style[variable] ?? fallback),
        fallback,
      );
    }
  }

  customStyle["--cv-font-headings"] = ensureSansSerifFallback(
    String(
      style["--cv-font-headings"] ??
        style["--font-serif"] ??
        DEFAULT_CUSTOM_FONTS.headings,
    ),
  );
  customStyle["--cv-font-body"] = ensureSansSerifFallback(
    String(
      style["--cv-font-body"] ??
        style["--font-sans"] ??
        DEFAULT_CUSTOM_FONTS.body,
    ),
  );

  return customStyle;
}
