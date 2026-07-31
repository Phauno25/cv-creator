import type { ChangeEvent, FormEvent } from "react"
import {
  BriefcaseBusinessIcon,
  CircleDotIcon,
  CodeXmlIcon,
  FileDownIcon,
  PaletteIcon,
  SearchIcon,
} from "lucide-react"

import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import type { CvSettings, SocialLinks } from "@/lib/cv-data"

type ExtrasEditorProps = {
  socialLinks: SocialLinks
  onSocialLinksChange: (value: SocialLinks) => void
  settings: CvSettings
  onSettingsChange: (value: CvSettings) => void
}

export function ExtrasEditor({
  socialLinks,
  onSocialLinksChange,
  settings,
  onSettingsChange,
}: ExtrasEditorProps) {
  function preventSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  function updateSocialLink(
    field: keyof SocialLinks,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    onSocialLinksChange({ ...socialLinks, [field]: event.target.value })
  }

  function updateSetting(
    field: keyof CvSettings,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    onSettingsChange({ ...settings, [field]: event.target.value })
  }

  const completedLinks = Object.values(socialLinks).filter(Boolean).length

  return (
    <div className="overflow-hidden rounded-lg border border-border/70 bg-card">
      <section className="p-4 sm:p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold">Redes & Links</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Enlaces profesionales que aparecerán en la columna lateral.
            </p>
          </div>
          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            {completedLinks}/4
          </span>
        </div>
          <form aria-label="Redes y links" onSubmit={preventSubmit}>
            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="social-github">GitHub</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="social-github"
                    type="url"
                    value={socialLinks.github}
                    placeholder="https://github.com/usuario"
                    onChange={(event) => updateSocialLink("github", event)}
                  />
                  <InputGroupAddon align="inline-start">
                    <CodeXmlIcon aria-hidden="true" />
                  </InputGroupAddon>
                </InputGroup>
              </Field>

              <Field>
                <FieldLabel htmlFor="social-linkedin">LinkedIn</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="social-linkedin"
                    type="url"
                    value={socialLinks.linkedin}
                    placeholder="https://linkedin.com/in/usuario"
                    onChange={(event) => updateSocialLink("linkedin", event)}
                  />
                  <InputGroupAddon align="inline-start">
                    <BriefcaseBusinessIcon aria-hidden="true" />
                  </InputGroupAddon>
                </InputGroup>
              </Field>

              <Field>
                <FieldLabel htmlFor="social-behance">Behance</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="social-behance"
                    type="url"
                    value={socialLinks.behance}
                    placeholder="https://behance.net/usuario"
                    onChange={(event) => updateSocialLink("behance", event)}
                  />
                  <InputGroupAddon align="inline-start">
                    <PaletteIcon aria-hidden="true" />
                  </InputGroupAddon>
                </InputGroup>
              </Field>

              <Field>
                <FieldLabel htmlFor="social-dribbble">Dribbble</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="social-dribbble"
                    type="url"
                    value={socialLinks.dribbble}
                    placeholder="https://dribbble.com/usuario"
                    onChange={(event) => updateSocialLink("dribbble", event)}
                  />
                  <InputGroupAddon align="inline-start">
                    <CircleDotIcon aria-hidden="true" />
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </FieldGroup>
          </form>
      </section>

      <section className="border-t border-border/70 p-4 sm:p-5">
        <div className="mb-5">
          <h3 className="text-sm font-semibold">Ajustes del CV</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Configurá los datos de exportación y de la página.
          </p>
        </div>
          <form aria-label="Ajustes del currículum" onSubmit={preventSubmit}>
            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="pdf-file-name">
                  <FileDownIcon aria-hidden="true" />
                  Nombre de los archivos
                </FieldLabel>
                <Input
                  id="pdf-file-name"
                  value={settings.pdfFileName}
                  placeholder="MiCV_2026"
                  onChange={(event) => updateSetting("pdfFileName", event)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="page-title">
                  <SearchIcon aria-hidden="true" />
                  Título SEO de la página
                </FieldLabel>
                <Input
                  id="page-title"
                  value={settings.pageTitle}
                  placeholder="Tu nombre | Tu rol"
                  onChange={(event) => updateSetting("pageTitle", event)}
                />
              </Field>
            </FieldGroup>
          </form>
        <p className="mt-4 text-xs text-muted-foreground">
          El título de la página se actualiza en vivo.
        </p>
      </section>
    </div>
  )
}
