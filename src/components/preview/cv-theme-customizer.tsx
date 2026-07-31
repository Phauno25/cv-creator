import { useEffect, useRef, useState } from "react";
import { RotateCcwIcon, SlidersHorizontalIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import {
  CV_COLOR_GROUPS,
  DEFAULT_CUSTOM_COLORS,
  DEFAULT_CUSTOM_FONTS,
} from "@/lib/cv-theme-customization";
import type { CvThemeStyle, CvThemeVersion } from "@/lib/cv-themes";

type CvThemeCustomizerProps = {
  value: CvThemeStyle;
  version: CvThemeVersion;
  baseTheme: string;
  themes: Array<{ value: string; label: string }>;
  onChange: (value: CvThemeStyle) => void;
  onVersionChange: (version: CvThemeVersion) => void;
  onBaseThemeChange: (value: string | null) => void;
  onReset: () => void;
};

function normalizeHexColor(value: string) {
  const trimmedValue = value.trim();
  const color = trimmedValue.startsWith("#")
    ? trimmedValue
    : `#${trimmedValue}`;

  return /^#[\da-f]{6}$/i.test(color) ? color.toLowerCase() : null;
}

type HexColorFieldProps = {
  id: string;
  label: string;
  color: string;
  onChange: (color: string) => void;
};

function HexColorField({ id, label, color, onChange }: HexColorFieldProps) {
  const [draft, setDraft] = useState(color.toUpperCase());
  const normalizedDraft = normalizeHexColor(draft);
  const isInvalid = normalizedDraft === null;

  useEffect(() => {
    setDraft(color.toUpperCase());
  }, [color]);

  return (
    <Field orientation="horizontal" data-invalid={isInvalid}>
      <FieldLabel htmlFor={`${id}-hex`} className="min-w-0 text-xs font-normal">
        {label}
      </FieldLabel>
      <Input
        id={`${id}-hex`}
        value={draft}
        maxLength={7}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={isInvalid || undefined}
        aria-label={`Color hexadecimal de ${label}`}
        placeholder="#000000"
        className="w-24 shrink-0 px-2 font-mono text-[0.68rem] uppercase"
        onChange={(event) => {
          const nextDraft = event.target.value;
          const nextColor = normalizeHexColor(nextDraft);

          setDraft(nextDraft);
          if (nextColor) onChange(nextColor);
        }}
        onBlur={() => {
          if (isInvalid) setDraft(color.toUpperCase());
        }}
      />
      <input
        id={`${id}-picker`}
        type="color"
        value={color}
        aria-label={`Selector de color para ${label}`}
        className="size-8 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

const FONT_COMMIT_DELAY = 650;
const GENERIC_FONT_FAMILIES = new Set([
  "cursive",
  "fantasy",
  "monospace",
  "sans-serif",
  "serif",
  "system-ui",
  "ui-monospace",
  "ui-sans-serif",
  "ui-serif",
]);

function getPrimaryFontName(fontFamily: string) {
  const primaryFont = fontFamily.split(",")[0]?.trim() ?? "";
  return primaryFont.replace(/^(["'])(.*)\1$/, "$2") || "sans-serif";
}

function normalizeFontName(value: string) {
  const fontName = value.trim().replace(/^(["'])(.*)\1$/, "$2");
  return fontName && /^[\p{L}\p{N} ._-]+$/u.test(fontName) ? fontName : null;
}

function createFontStack(fontName: string) {
  const normalizedName = fontName.toLowerCase();
  if (normalizedName === "sans-serif") return "sans-serif";

  return GENERIC_FONT_FAMILIES.has(normalizedName)
    ? `${normalizedName}, sans-serif`
    : `"${fontName}", sans-serif`;
}

type FontFamilyFieldProps = {
  id: string;
  label: string;
  fontFamily: string;
  onChange: (fontFamily: string) => void;
};

function FontFamilyField({
  id,
  label,
  fontFamily,
  onChange,
}: FontFamilyFieldProps) {
  const [draft, setDraft] = useState(() => getPrimaryFontName(fontFamily));
  const [isInvalid, setIsInvalid] = useState(false);
  const commitTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keepInvalidState = useRef(false);

  useEffect(() => {
    setDraft(getPrimaryFontName(fontFamily));
    if (!keepInvalidState.current) setIsInvalid(false);
    keepInvalidState.current = false;
  }, [fontFamily]);

  useEffect(
    () => () => {
      if (commitTimeout.current) clearTimeout(commitTimeout.current);
    },
    [],
  );

  function commit(nextDraft: string) {
    const fontName = normalizeFontName(nextDraft);

    if (!fontName) {
      setDraft("sans-serif");
      setIsInvalid(true);
      keepInvalidState.current = true;
      onChange("sans-serif");
      return;
    }

    setDraft(fontName);
    setIsInvalid(false);
    keepInvalidState.current = false;
    onChange(createFontStack(fontName));
  }

  function cancelScheduledCommit() {
    if (!commitTimeout.current) return;
    clearTimeout(commitTimeout.current);
    commitTimeout.current = null;
  }

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={id} className="font-normal">
        {label}
      </FieldLabel>
      <Input
        id={id}
        value={draft}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={isInvalid || undefined}
        placeholder="Ej. Inter"
        onChange={(event) => {
          const nextDraft = event.target.value;
          setDraft(nextDraft);
          setIsInvalid(false);
          cancelScheduledCommit();
          commitTimeout.current = setTimeout(
            () => commit(nextDraft),
            FONT_COMMIT_DELAY,
          );
        }}
        onBlur={(event) => {
          cancelScheduledCommit();
          commit(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          cancelScheduledCommit();
          commit(event.currentTarget.value);
          event.currentTarget.blur();
        }}
      />
      <FieldDescription className="text-xs">
        {isInvalid ? "Nombre inválido. Se aplicó sans-serif." : ""}
      </FieldDescription>
    </Field>
  );
}

export function CvThemeCustomizer({
  value,
  version,
  baseTheme,
  themes,
  onChange,
  onVersionChange,
  onBaseThemeChange,
  onReset,
}: CvThemeCustomizerProps) {
  return (
    <aside
      aria-labelledby="custom-theme-heading"
      className="mx-auto w-full max-w-208 self-start overflow-hidden rounded-xl border bg-background shadow-sm @min-[72rem]:sticky @min-[72rem]:top-4 @min-[72rem]:max-w-none"
    >
      <div className="flex items-start gap-3 px-4 py-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <SlidersHorizontalIcon aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id="custom-theme-heading" className="text-sm font-semibold">
            Personalizar CV
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            Ajustá las versiones PDF y web de forma independiente.
          </p>
        </div>
      </div>

      <FieldGroup className="gap-2 px-4 pb-4">
        <Field>
          <FieldLabel className="text-xs">Versión a editar</FieldLabel>
          <ToggleGroup
            value={[version]}
            variant="activeSecondary"
            size="sm"
            spacing={0}
            aria-label="Versión personalizada a editar"
            className="w-full"
            onValueChange={(values) => {
              const nextVersion = values.at(0);

              if (nextVersion === "pdf" || nextVersion === "web") {
                onVersionChange(nextVersion);
              }
            }}
          >
            <ToggleGroupItem value="pdf" className="flex-1">
              Versión PDF
            </ToggleGroupItem>
            <ToggleGroupItem value="web" className="flex-1">
              Versión web
            </ToggleGroupItem>
          </ToggleGroup>
          <FieldDescription className="text-xs">
            Cada versión conserva sus propios colores y tipografías.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="custom-theme-base" className="text-xs">
            Tema base
          </FieldLabel>
          <Select
            items={themes}
            value={baseTheme}
            onValueChange={onBaseThemeChange}
          >
            <SelectTrigger
              id="custom-theme-base"
              size="sm"
              className="w-full bg-background"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                {themes.map((theme) => (
                  <SelectItem key={theme.value} value={theme.value}>
                    {theme.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </FieldGroup>

      <Separator />

      <Accordion multiple defaultValue={["header"]} className="px-4">
        {CV_COLOR_GROUPS.map((group) => (
          <AccordionItem key={group.id} value={group.id}>
            <AccordionTrigger className="py-3 text-xs hover:no-underline font-semibold">
              {group.label}
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <FieldGroup className="gap-3">
                {group.variables.map(([variable, label]) => {
                  const color = String(
                    value[variable] ?? DEFAULT_CUSTOM_COLORS[variable],
                  );
                  const inputId = `custom-theme-${variable.slice(2)}`;

                  return (
                    <HexColorField
                      key={variable}
                      id={inputId}
                      label={label}
                      color={color}
                      onChange={(nextColor) =>
                        onChange({
                          ...value,
                          [variable]: nextColor,
                        })
                      }
                    />
                  );
                })}
              </FieldGroup>
            </AccordionContent>
          </AccordionItem>
        ))}

        <AccordionItem key={CV_COLOR_GROUPS.length + 1} value="custom">
          <AccordionTrigger className="py-3 text-xs hover:no-underline font-semibold">
            Tipografías
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <p className="text-xs text-muted-foreground">
              Se aplican al terminar de escribir o al salir del campo.
            </p>
            <FieldGroup className="gap-4">
              <FontFamilyField
                id="custom-theme-font-headings"
                label="Títulos"
                fontFamily={String(
                  value["--cv-font-headings"] ?? DEFAULT_CUSTOM_FONTS.headings,
                )}
                onChange={(fontFamily) =>
                  onChange({
                    ...value,
                    "--cv-font-headings": fontFamily,
                  })
                }
              />
              <FontFamilyField
                id="custom-theme-font-body"
                label="Cuerpo"
                fontFamily={String(
                  value["--cv-font-body"] ?? DEFAULT_CUSTOM_FONTS.body,
                )}
                onChange={(fontFamily) =>
                  onChange({
                    ...value,
                    "--cv-font-body": fontFamily,
                  })
                }
              />
            </FieldGroup>
            <p className="text-xs text-muted-foreground">
              Deben estar instaladas o cargadas en el navegador.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      {/* 
      <Separator />

      <section aria-labelledby="custom-fonts-heading" className="px-4 py-4">
        <h3 id="custom-fonts-heading" className="text-xs font-semibold">
          Tipografías
        </h3>
        <p className="mt-1 mb-4 text-xs leading-relaxed text-muted-foreground">
          Se aplican al terminar de escribir o al salir del campo.
        </p>
        <FieldGroup className="gap-4">
          <FontFamilyField
            id="custom-theme-font-headings"
            label="Títulos"
            fontFamily={String(
              value["--cv-font-headings"] ?? DEFAULT_CUSTOM_FONTS.headings,
            )}
            onChange={(fontFamily) =>
              onChange({
                ...value,
                "--cv-font-headings": fontFamily,
              })
            }
          />
          <FontFamilyField
            id="custom-theme-font-body"
            label="Cuerpo"
            fontFamily={String(
              value["--cv-font-body"] ?? DEFAULT_CUSTOM_FONTS.body,
            )}
            onChange={(fontFamily) =>
              onChange({
                ...value,
                "--cv-font-body": fontFamily,
              })
            }
          />
        </FieldGroup>
      </section> */}

      <Separator />

      <div className="p-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onReset}
        >
          <RotateCcwIcon data-icon="inline-start" />
          Restablecer versión {version === "pdf" ? "PDF" : "web"}
        </Button>
      </div>
    </aside>
  );
}
