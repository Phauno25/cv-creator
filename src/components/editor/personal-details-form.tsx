import type { ChangeEvent, FormEvent } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  type PersonalDetails,
} from "@/lib/cv-data";
import { PhoneInput } from "../reui/phone-input";

type PersonalDetailsFormProps = {
  value: PersonalDetails;
  onChange: (value: PersonalDetails) => void;
};

export function PersonalDetailsForm({
  value,
  onChange,
}: PersonalDetailsFormProps) {
  function updateField(
    field: keyof PersonalDetails,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    onChange({ ...value, [field]: event.target.value });
  }

  function preventSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  function updatePhone(phone: string) {
    onChange({ ...value, phone });
  }

  function updateWhatsappEnabled(whatsappEnabled: boolean) {
    onChange({
      ...value,
      whatsappEnabled,
      whatsappMessage:
        whatsappEnabled && !value.whatsappMessage.trim()
          ? DEFAULT_WHATSAPP_MESSAGE
          : value.whatsappMessage,
    });
  }

  const initials = value.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <form aria-label="Perfil y contacto" onSubmit={preventSubmit}>
      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Field className="border-b border-border/70 pb-5 sm:col-span-2">
          <div className="flex items-center gap-4">
            <Avatar className="size-18 border-2 border-primary/30">
              <AvatarImage
                src={value.avatarUrl}
                alt={value.name ? `Foto de ${value.name}` : "Foto de perfil"}
              />
              <AvatarFallback>{initials || "CV"}</AvatarFallback>
            </Avatar>
            <FieldContent>
              <FieldLabel htmlFor="avatar-url">Foto de perfil</FieldLabel>
              <Input
                id="avatar-url"
                name="avatarUrl"
                type="url"
                value={value.avatarUrl}
                placeholder="https://..."
                onChange={(event) => updateField("avatarUrl", event)}
              />
              <FieldDescription>
                Pegá la URL pública de una imagen de perfil.
              </FieldDescription>
            </FieldContent>
          </div>
        </Field>

        <Field>
          <FieldLabel htmlFor="full-name">Nombre completo</FieldLabel>
          <Input
            id="full-name"
            name="name"
            value={value.name}
            autoComplete="name"
            placeholder="Tu nombre completo"
            onChange={(event) => updateField("name", event)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="professional-title">Título / Rol</FieldLabel>
          <Input
            id="professional-title"
            name="title"
            value={value.title}
            autoComplete="organization-title"
            placeholder="Product Designer & UX/UI"
            onChange={(event) => updateField("title", event)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            value={value.email}
            autoComplete="email"
            placeholder="tu@email.com"
            onChange={(event) => updateField("email", event)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="phone">Teléfono</FieldLabel>
          <PhoneInput
            defaultCountry="AR"
            id="phone"
            name="phone"
            type="tel"
            value={value.phone}
            autoComplete="tel"
            placeholder="+54 11 1234-5678"
            onChange={updatePhone}
          />
        </Field>

        <Field orientation="horizontal" className="rounded-md border p-3">
          <Checkbox
            id="whatsapp-enabled"
            checked={value.whatsappEnabled}
            onCheckedChange={updateWhatsappEnabled}
          />
          <FieldContent>
            <FieldLabel htmlFor="whatsapp-enabled">
              Habilitar WhatsApp
            </FieldLabel>
            <FieldDescription>
              El teléfono abrirá una conversación de WhatsApp desde el CV.
            </FieldDescription>
          </FieldContent>
        </Field>

        <Field
          data-disabled={!value.whatsappEnabled}
          className="sm:col-span-2"
        >
          <FieldLabel htmlFor="whatsapp-message">
            Mensaje de WhatsApp
          </FieldLabel>
          <Textarea
            id="whatsapp-message"
            name="whatsappMessage"
            value={value.whatsappMessage}
            rows={3}
            disabled={!value.whatsappEnabled}
            placeholder={DEFAULT_WHATSAPP_MESSAGE}
            onChange={(event) => updateField("whatsappMessage", event)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="location">Ubicación</FieldLabel>
          <Input
            id="location"
            name="location"
            value={value.location}
            autoComplete="address-level2"
            placeholder="Buenos Aires, Argentina"
            onChange={(event) => updateField("location", event)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="website">Website / Portfolio</FieldLabel>
          <Input
            id="website"
            name="website"
            type="url"
            value={value.website}
            autoComplete="url"
            placeholder="https://tuportfolio.com"
            onChange={(event) => updateField("website", event)}
          />
        </Field>
      </FieldGroup>
    </form>
  );
}
