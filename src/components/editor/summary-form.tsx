import type { ChangeEvent } from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type SummaryFormProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SummaryForm({ value, onChange }: SummaryFormProps) {
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(event.target.value);
  }

  return (
    <Field className="p-4">
      <FieldLabel htmlFor="professional-summary">Texto “Sobre mí”</FieldLabel>
      <Textarea
        id="professional-summary"
        name="summary"
        value={value}
        rows={8}
        placeholder="Describí tu experiencia, especialidades y el valor que aportás..."
        onChange={handleChange}
      />
      <FieldDescription className="text-xs">
        Usá saltos de línea para separar párrafos en el currículum.
      </FieldDescription>
    </Field>
  );
}
