export type PersonalDetails = {
  name: string
  title: string
  email: string
  phone: string
  whatsappEnabled: boolean
  whatsappMessage: string
  location: string
  website: string
  avatarUrl: string
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola, he visto tu CV y quería contactarte."

export type WorkExperience = {
  id: string
  role: string
  company: string
  period: string
  logoUrl: string
  description: string
  bullets: string[]
  tags: string[]
}

export type Competencies = {
  skills: string[]
  tools: string[]
  languages: string[]
}

export type SocialLinks = {
  github: string
  linkedin: string
  behance: string
  dribbble: string
}

export type CvSettings = {
  pdfFileName: string
  pageTitle: string
}

export type CvDocument = {
  personalDetails: PersonalDetails
  summary: string
  workExperiences: WorkExperience[]
  competencies: Competencies
  socialLinks: SocialLinks
  settings: CvSettings
}

export function createEmptyCvDocument(): CvDocument {
  return {
    personalDetails: {
      name: "",
      title: "",
      email: "",
      phone: "",
      whatsappEnabled: false,
      whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
      location: "",
      website: "",
      avatarUrl: "",
    },
    summary: "",
    workExperiences: [],
    competencies: {
      skills: [],
      tools: [],
      languages: [],
    },
    socialLinks: {
      github: "",
      linkedin: "",
      behance: "",
      dribbble: "",
    },
    settings: {
      pdfFileName: "",
      pageTitle: "",
    },
  }
}
