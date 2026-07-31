import { useState, type FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import {
  LanguagesIcon,
  PlusIcon,
  WrenchIcon,
  XIcon,
  ZapIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import type { Competencies } from "@/lib/cv-data";

type CompetenciesEditorProps = {
  value: Competencies;
  onChange: (value: Competencies) => void;
};

type CompetencyKey = keyof Competencies;

type CompetencyCardConfig = {
  key: CompetencyKey;
  title: string;
  description: string;
  inputLabel: string;
  placeholder: string;
  emptyDescription: string;
  icon: LucideIcon;
};

const COMPETENCY_CARDS: CompetencyCardConfig[] = [
  {
    key: "skills",
    title: "Skills",
    description: "Habilidades y competencias profesionales.",
    inputLabel: "Nueva skill",
    placeholder: "Ej. Product Design",
    emptyDescription: "Añadí habilidades que describan tu perfil profesional.",
    icon: ZapIcon,
  },
  {
    key: "tools",
    title: "Tools & Tech",
    description: "Herramientas, tecnologías y plataformas que usás.",
    inputLabel: "Nueva herramienta",
    placeholder: "Ej. Figma",
    emptyDescription: "Añadí las herramientas y tecnologías que dominás.",
    icon: WrenchIcon,
  },
  {
    key: "languages",
    title: "Idiomas",
    description: "Idiomas y nivel de dominio.",
    inputLabel: "Nuevo idioma",
    placeholder: "Ej. Inglés — Avanzado",
    emptyDescription: "Añadí un idioma junto con tu nivel de dominio.",
    icon: LanguagesIcon,
  },
];

export function CompetenciesEditor({
  value,
  onChange,
}: CompetenciesEditorProps) {
  function updateGroup(key: CompetencyKey, items: string[]) {
    onChange({ ...value, [key]: items });
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border/70 bg-card">
      {COMPETENCY_CARDS.map((config, index) => (
        <div
          key={config.key}
          className={index > 0 ? "border-t border-border/70" : undefined}
        >
          <CompetencyGroup
            config={config}
            value={value[config.key]}
            onChange={(items) => updateGroup(config.key, items)}
          />
        </div>
      ))}
    </div>
  );
}

type CompetencyCardProps = {
  config: CompetencyCardConfig;
  value: string[];
  onChange: (value: string[]) => void;
};

function CompetencyGroup({ config, value, onChange }: CompetencyCardProps) {
  const [draft, setDraft] = useState("");
  const Icon = config.icon;

  function addItem() {
    const item = draft.trim();
    if (
      !item ||
      value.some((entry) => entry.toLowerCase() === item.toLowerCase())
    ) {
      return;
    }

    onChange([...value, item]);
    setDraft("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addItem();
  }

  function removeItem(item: string) {
    onChange(value.filter((entry) => entry !== item));
  }

  return (
    <section className="grid gap-5 p-4 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] sm:p-5">
      <div>
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Icon aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">{config.title}</h3>
            <p className="text-xs text-muted-foreground">
              {value.length} {value.length === 1 ? "elemento" : "elementos"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {config.description}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {value.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {value.map((item) => (
              <Badge
                key={item}
                variant="default"
                render={<button type="button" />}
                aria-label={`Quitar ${item}`}
                onClick={() => removeItem(item)}
                className="cursor-pointer"
              >
                {item}
                <XIcon data-icon="inline-end" />
              </Badge>
            ))}
          </div>
        ) : (
          <p className="rounded-md border border-dashed border-border px-3 py-2.5 text-xs text-muted-foreground">
            {config.emptyDescription}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <Field>
            <FieldLabel
              htmlFor={`competency-${config.key}`}
              className="sr-only"
            >
              {config.inputLabel}
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id={`competency-${config.key}`}
                value={draft}
                placeholder={config.placeholder}
                onChange={(event) => setDraft(event.target.value)}
              />
              <InputGroupAddon align="inline-end">
                {draft.length > 0 && (
                  <InputGroupButton
                    type="submit"
                    size="xs"
                    variant="default"
                    aria-label={`Añadir a ${config.title}`}
                    className="w-fit"
                  >
                    Agregar <PlusIcon />
                  </InputGroupButton>
                )}
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </form>
      </div>
    </section>
  );
}
