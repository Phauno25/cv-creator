import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BriefcaseBusinessIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";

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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { WorkExperience } from "@/lib/cv-data";

type WorkExperienceEditorProps = {
  value: WorkExperience[];
  onChange: (value: WorkExperience[]) => void;
};

function createExperience(): WorkExperience {
  return {
    id: `experience-${Date.now()}`,
    role: "",
    company: "",
    period: "",
    logoUrl: "",
    description: "",
    bullets: [],
    tags: [],
  };
}

export function WorkExperienceEditor({
  value,
  onChange,
}: WorkExperienceEditorProps) {
  const [openExperiences, setOpenExperiences] = useState<string[]>(() =>
    value[0] ? [value[0].id] : [],
  );

  function addExperience() {
    const experience = createExperience();
    setOpenExperiences((current) => [experience.id, ...current]);
    onChange([experience, ...value]);
  }

  function updateExperience(id: string, next: WorkExperience) {
    onChange(
      value.map((experience) => (experience.id === id ? next : experience)),
    );
  }

  function moveExperience(index: number, direction: -1 | 1) {
    const destination = index + direction;
    if (destination < 0 || destination >= value.length) return;

    const next = [...value];
    [next[index], next[destination]] = [next[destination], next[index]];
    onChange(next);
  }

  function deleteExperience(id: string) {
    setOpenExperiences((current) =>
      current.filter((experienceId) => experienceId !== id),
    );
    onChange(value.filter((experience) => experience.id !== id));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Ordená los puestos según la lectura que quieras mostrar en el CV.
        </p>
        <Button type="button" size="sm" onClick={addExperience}>
          <PlusIcon data-icon="inline-start" />
          Añadir experiencia
        </Button>
      </div>

      {value.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BriefcaseBusinessIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>Todavía no hay experiencias</EmptyTitle>
            <EmptyDescription>
              Añadí tu primer puesto para comenzar esta sección.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" size="sm" onClick={addExperience}>
              <PlusIcon data-icon="inline-start" />
              Añadir experiencia
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Accordion
          multiple
          value={openExperiences}
          onValueChange={setOpenExperiences}
          className="gap-3"
        >
          {value.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              value={experience}
              index={index}
              total={value.length}
              onChange={(next) => updateExperience(experience.id, next)}
              onMove={moveExperience}
              onDelete={() => deleteExperience(experience.id)}
            />
          ))}
        </Accordion>
      )}
    </div>
  );
}

type ExperienceCardProps = {
  value: WorkExperience;
  index: number;
  total: number;
  onChange: (value: WorkExperience) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onDelete: () => void;
};

function ExperienceCard({
  value,
  index,
  total,
  onChange,
  onMove,
  onDelete,
}: ExperienceCardProps) {
  const [tagDraft, setTagDraft] = useState("");
  const fieldPrefix = `experience-${value.id}`;

  function updateField(
    field: "role" | "company" | "period" | "logoUrl" | "description",
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    onChange({ ...value, [field]: event.target.value });
  }

  function updateBullets(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange({ ...value, bullets: event.target.value.split("\n") });
  }

  function addTag() {
    const tag = tagDraft.trim();
    if (
      !tag ||
      value.tags.some((item) => item.toLowerCase() === tag.toLowerCase())
    ) {
      return;
    }

    onChange({ ...value, tags: [...value.tags, tag] });
    setTagDraft("");
  }

  function handleTagSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addTag();
  }

  function removeTag(tag: string) {
    onChange({ ...value, tags: value.tags.filter((item) => item !== tag) });
  }

  return (
    <AccordionItem
      value={value.id}
      className="relative overflow-hidden rounded-lg border bg-card text-card-foreground not-last:border-b"
    >
      <AccordionTrigger className="min-h-16 rounded-none px-4 py-3 pr-36 hover:no-underline bg-linear-30 from-background to-primary/5">
        <span className="min-w-0 text-left">
        <span className="flex items-center gap-2">
          <span className="text-sm font-bold text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          {value.role || "Nueva experiencia"}
        </span>
        <span className="mt-1 block truncate text-sm font-normal text-muted-foreground">
          {[value.company, value.period].filter(Boolean).join(" · ") ||
            "Completá los datos del puesto"}
        </span>
        </span>
      </AccordionTrigger>
      <div className="absolute top-2.5 right-10 flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Mover experiencia hacia arriba"
            disabled={index === 0}
            onClick={() => onMove(index, -1)}
          >
            <ArrowUpIcon />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Mover experiencia hacia abajo"
            disabled={index === total - 1}
            onClick={() => onMove(index, 1)}
          >
            <ArrowDownIcon />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  variant="destructive"
                  size="icon-sm"
                  aria-label="Eliminar experiencia"
                />
              }
            >
              <Trash2Icon />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <Trash2Icon aria-hidden="true" />
                </AlertDialogMedia>
                <AlertDialogTitle>¿Eliminar esta experiencia?</AlertDialogTitle>
                <AlertDialogDescription>
                  Se quitará “{value.role || "Nueva experiencia"}” del editor y
                  de la vista previa.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={onDelete}>
                  Eliminar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
      </div>

      <AccordionContent className="border-t border-border p-0">
      <div className="bg-background p-4">
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor={`${fieldPrefix}-role`}>Cargo / Rol</FieldLabel>
            <Input
              id={`${fieldPrefix}-role`}
              value={value.role}
              placeholder="Frontend Developer"
              onChange={(event) => updateField("role", event)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${fieldPrefix}-company`}>Empresa</FieldLabel>
            <Input
              id={`${fieldPrefix}-company`}
              value={value.company}
              placeholder="Nombre de la empresa"
              onChange={(event) => updateField("company", event)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${fieldPrefix}-period`}>Período</FieldLabel>
            <Input
              id={`${fieldPrefix}-period`}
              value={value.period}
              placeholder="2022 — actualidad"
              onChange={(event) => updateField("period", event)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${fieldPrefix}-logo`}>Logo (URL)</FieldLabel>
            <Input
              id={`${fieldPrefix}-logo`}
              type="url"
              value={value.logoUrl}
              placeholder="https://..."
              onChange={(event) => updateField("logoUrl", event)}
            />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor={`${fieldPrefix}-description`}>
              Descripción breve
            </FieldLabel>
            <Textarea
              id={`${fieldPrefix}-description`}
              value={value.description}
              rows={3}
              placeholder="Contá brevemente tu función y alcance."
              onChange={(event) => updateField("description", event)}
            />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor={`${fieldPrefix}-bullets`}>
              Responsabilidades y logros
            </FieldLabel>
            <Textarea
              id={`${fieldPrefix}-bullets`}
              value={value.bullets.join("\n")}
              rows={5}
              placeholder={
                "Una responsabilidad o logro por línea\nOtro resultado destacado"
              }
              onChange={updateBullets}
            />
            <FieldDescription>Escribí un ítem por línea.</FieldDescription>
          </Field>
        </FieldGroup>
      </div>

      <Separator />
      <div className="bg-background p-4">
        <Field className="gap-3">
          <FieldLabel htmlFor={`${fieldPrefix}-tag`}>
            Tecnologías y habilidades
          </FieldLabel>
          {value.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {value.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="gap-1 pl-2.5 pr-1"
                >
                  {tag}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Quitar ${tag}`}
                    onClick={() => removeTag(tag)}
                  >
                    <XIcon />
                  </Button>
                </Badge>
              ))}
            </div>
          )}
          <form className="w-full" onSubmit={handleTagSubmit}>
            <InputGroup>
              <InputGroupInput
                id={`${fieldPrefix}-tag`}
                value={tagDraft}
                placeholder="Ej. React"
                onChange={(event) => setTagDraft(event.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="submit"
                  size="icon-xs"
                  aria-label="Añadir etiqueta"
                >
                  <PlusIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </Field>
      </div>
      </AccordionContent>
    </AccordionItem>
  );
}
