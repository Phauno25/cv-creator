import {
  createEmptyCvDocument,
  DEFAULT_WHATSAPP_MESSAGE,
  type CvDocument,
  type WorkExperience,
} from "@/lib/cv-data"

const CV_STORAGE_KEY = "cv-creator:document:v1"
const CV_STORAGE_VERSION = 1

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function getString(record: UnknownRecord, key: string) {
  return typeof record[key] === "string" ? record[key] : ""
}

function getBoolean(record: UnknownRecord, key: string) {
  return typeof record[key] === "boolean" ? record[key] : false
}

function getStringArray(value: unknown) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : []
}

function normalizeWorkExperiences(value: unknown): WorkExperience[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((item, index) => {
    if (!isRecord(item)) return []

    return [
      {
        id: getString(item, "id") || `stored-experience-${index}`,
        role: getString(item, "role"),
        company: getString(item, "company"),
        period: getString(item, "period"),
        logoUrl: getString(item, "logoUrl"),
        description: getString(item, "description"),
        bullets: getStringArray(item.bullets),
        tags: getStringArray(item.tags),
      },
    ]
  })
}

function normalizeCvDocument(value: unknown): CvDocument {
  const emptyDocument = createEmptyCvDocument()
  if (!isRecord(value)) return emptyDocument

  const personalDetails = isRecord(value.personalDetails)
    ? value.personalDetails
    : {}
  const competencies = isRecord(value.competencies) ? value.competencies : {}
  const socialLinks = isRecord(value.socialLinks) ? value.socialLinks : {}
  const settings = isRecord(value.settings) ? value.settings : {}

  return {
    personalDetails: {
      name: getString(personalDetails, "name"),
      title: getString(personalDetails, "title"),
      email: getString(personalDetails, "email"),
      phone: getString(personalDetails, "phone"),
      whatsappEnabled: getBoolean(personalDetails, "whatsappEnabled"),
      whatsappMessage:
        typeof personalDetails.whatsappMessage === "string"
          ? personalDetails.whatsappMessage
          : DEFAULT_WHATSAPP_MESSAGE,
      location: getString(personalDetails, "location"),
      website: getString(personalDetails, "website"),
      avatarUrl: getString(personalDetails, "avatarUrl"),
    },
    summary: getString(value, "summary"),
    workExperiences: normalizeWorkExperiences(value.workExperiences),
    competencies: {
      skills: getStringArray(competencies.skills),
      tools: getStringArray(competencies.tools),
      languages: getStringArray(competencies.languages),
    },
    socialLinks: {
      github: getString(socialLinks, "github"),
      linkedin: getString(socialLinks, "linkedin"),
      behance: getString(socialLinks, "behance"),
      dribbble: getString(socialLinks, "dribbble"),
    },
    settings: {
      pdfFileName: getString(settings, "pdfFileName"),
      pageTitle: getString(settings, "pageTitle"),
    },
  }
}

export function loadCvDocument(): CvDocument {
  try {
    const storedValue = window.localStorage.getItem(CV_STORAGE_KEY)
    if (!storedValue) return createEmptyCvDocument()

    const parsedValue: unknown = JSON.parse(storedValue)
    if (!isRecord(parsedValue) || parsedValue.version !== CV_STORAGE_VERSION) {
      return createEmptyCvDocument()
    }

    return normalizeCvDocument(parsedValue.document)
  } catch (error) {
    console.warn("No se pudo restaurar el currículum guardado.", error)
    return createEmptyCvDocument()
  }
}

export function saveCvDocument(document: CvDocument) {
  try {
    window.localStorage.setItem(
      CV_STORAGE_KEY,
      JSON.stringify({ version: CV_STORAGE_VERSION, document }),
    )
  } catch (error) {
    console.warn("No se pudo guardar el currículum localmente.", error)
  }
}
