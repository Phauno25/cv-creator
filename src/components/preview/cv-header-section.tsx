import type { PersonalDetails } from "@/lib/cv-data";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeIcon,
  MessageCircleIcon,
  type LucideIcon,
} from "lucide-react";
import { getInitials } from "@/lib/utils";

type ContactItemProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

function ContactItem({ icon: Icon, label, value, href }: ContactItemProps) {
  if (!value) return null;

  const content = (
    <>
      <Icon aria-hidden="true" className="text-(--cv-header-icon) shrink-0" />
      <span className="truncate text-(--cv-header-text) [font-family:var(--cv-font-body)] leading-relaxed text-normal">
        {value}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${label}: ${value}`}
        title={label}
        className="flex min-w-0 items-center gap-1.5 text-[0.68rem] text-(--cv-header-text) transition-colors hover:text-(--cv-header-title)"
      >
        {content}
      </a>
    );
  }

  return (
    <p
      aria-label={`${label}: ${value}`}
      title={label}
      className="flex min-w-0 items-center gap-1.5 text-[0.68rem] text-(--cv-header-text)"
    >
      {content}
    </p>
  );
}

function CvHeaderSection({
  avatarUrl,
  name,
  title,
  email,
  phone,
  location,
  website,
  whatsappEnabled,
  whatsappMessage,
}: PersonalDetails) {
  const initials = getInitials(name);
  const whatsappPhone = phone.replace(/\D/g, "");
  const phoneHref = whatsappEnabled
    ? `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`
    : `tel:${phone.replace(/\s/g, "")}`;

  return (
    <header className="cv-preview-header relative border-b-4 border-(--cv-header-subtitle) bg-(--cv-header-bg) px-7 py-7 sm:px-9 sm:py-8">
      <div className="absolute top-0 right-0 h-full w-2/5" />
      <div className="relative flex items-center gap-5 sm:gap-7">
        <Avatar className="size-24 shrink-0 border-(--cv-header-icon) bg-(--cv-header-bg)">
          <AvatarImage
            src={avatarUrl}
            alt={name ? `Foto de ${name}` : "Foto de perfil"}
            className="object-cover object-top"
          />
          <AvatarFallback className="bg-(--cv-header-subtitle) text-lg text-(--cv-header-bg)">
            {initials || "CV"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <h1 className="text-(--cv-header-title) [font-family:var(--cv-font-headings)] text-xl leading-1.5 font-extrabold tracking-[0.045em] uppercase sm:text-2xl">
            {name || "Tu nombre completo"}
          </h1>
          <p className="mt-1.5 text-[0.66rem] [font-family:var(--cv-font-headings)] font-semibold tracking-widest text-(--cv-header-subtitle) uppercase sm:text-[0.7rem]">
            {title || "Tu título o rol profesional"}
          </p>

          <div className="mt-4 grid gap-x-4 gap-y-2 sm:grid-cols-2">
            <ContactItem
              icon={MailIcon}
              label="Email"
              value={email}
              href={email ? `mailto:${email}` : undefined}
            />
            <ContactItem
              icon={whatsappEnabled ? MessageCircleIcon : PhoneIcon}
              label={whatsappEnabled ? "WhatsApp" : "Teléfono"}
              value={phone}
              href={phone ? phoneHref : undefined}
            />
            <ContactItem icon={MapPinIcon} label="Ubicación" value={location} />
            <ContactItem
              icon={GlobeIcon}
              label="Website / Portfolio"
              value={website.replace(/^https?:\/\//, "")}
              href={website || undefined}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default CvHeaderSection;
