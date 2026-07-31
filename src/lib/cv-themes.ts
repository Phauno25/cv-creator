import type { CSSProperties } from "react";

type ThemeVariables = Record<`--${string}`, string>;

export type CvThemeStyle = CSSProperties & Partial<ThemeVariables>;
export type CvThemeVersion = "pdf" | "web";

type CvThemeMetadata = {
  label?: string;
  order?: number;
  hidden?: boolean;
};

// Opcional: personalizá aquí la etiqueta, el orden o la visibilidad de un CSS.
// La clave es el nombre del archivo sin la extensión `.css`.
export const CV_THEME_METADATA: Record<string, CvThemeMetadata> = {
  "cv creator": { label: "CV creator" },
};

const themeFiles = import.meta.glob<string>("/src/themes/*.css", {
  import: "default",
  query: "?inline",
});

function getThemeId(path: string) {
  return path.split("/").at(-1)?.replace(/\.css$/, "") ?? path;
}

function formatThemeLabel(themeId: string) {
  return themeId
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function extractThemeVariables(css: string, selector: string) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const declarations = css.match(
    new RegExp(`${escapedSelector}\\s*\\{([\\s\\S]*?)\\}`),
  )?.[1];

  if (!declarations) return {} as ThemeVariables;

  return Object.fromEntries(
    Array.from(declarations.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g), (match) => [
      match[1],
      match[2].trim(),
    ]),
  ) as ThemeVariables;
}

const discoveredThemes = Object.keys(themeFiles)
  .map((path) => {
    const value = getThemeId(path);
    const metadata = CV_THEME_METADATA[value];

    return {
      path,
      value,
      label: metadata?.label ?? formatThemeLabel(value),
    };
  })
  .filter((theme) => !CV_THEME_METADATA[theme.value]?.hidden)
  .sort((first, second) => {
    const firstOrder = CV_THEME_METADATA[first.value]?.order ?? 0;
    const secondOrder = CV_THEME_METADATA[second.value]?.order ?? 0;

    return firstOrder - secondOrder || first.label.localeCompare(second.label);
  });

export const CUSTOM_CV_THEME_ID = "custom";

export const CV_PRESET_THEMES = discoveredThemes.map(({ value, label }) => ({
  value,
  label,
}));

export const CV_THEMES = [
  ...CV_PRESET_THEMES,
  { value: CUSTOM_CV_THEME_ID, label: "Personalizado" },
];

export type CvThemeId = string;

const themeLoaders = Object.fromEntries(
  discoveredThemes.map(({ path, value }) => [value, themeFiles[path]]),
) as Record<string, () => Promise<string>>;

const themeCache = new Map<
  string,
  { light: ThemeVariables; dark: ThemeVariables }
>();

export async function getCvThemeStyle(
  theme: CvThemeId,
  version: CvThemeVersion,
) {
  let variables = themeCache.get(theme);

  if (!variables) {
    const loadTheme = themeLoaders[theme];
    if (!loadTheme) return {} as CvThemeStyle;

    const css = await loadTheme();
    variables = {
      light: extractThemeVariables(css, ":root"),
      dark: extractThemeVariables(css, ".dark"),
    };
    themeCache.set(theme, variables);
  }

  return {
    ...variables.light,
    ...(version === "web" ? variables.dark : {}),
  } as CvThemeStyle;
}
