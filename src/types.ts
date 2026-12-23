export interface CompanyFounder {
  name: string;
  role: string;
  education: string[];
  experience: string[];
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  brandMark: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  incorporationDate: string;
  predecessorYear: string;
  address: string;
  addressShort: string;
  phone: string;
  phoneHref: string;
  emails: string[];
  hours: string;
  founder: CompanyFounder;
  mission: string;
  vision: string;
  generalDisclaimer: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ProcessStep {
  stage: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  url: string;
  modeLabel: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  summary: string;
  whatItMeans: string;
  whatScavexOffers: string;
  capabilities: string[];
  applications: string[];
  processSteps: ProcessStep[];
  faqs: FaqItem[];
}

export interface Subcategory {
  number: string;
  slug: string;
  title: string;
  url: string;
  focus: string;
  overview: string;
  whyItMatters: string;
  image: string;
  imageAlt: string;
  items: ServiceItem[];
}

export interface Division {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  url: string;
  group: string;
  groupLabel: string;
  icon: string;
  themeVariant: string;
  image: string;
  imageAlt: string;
  heroConcept: string;
  summary: string;
  intro: string;
  approachNote: string;
  disclaimer?: string;
  externalUrl?: string;
  imagesPool: string[];
  subcategories: Subcategory[];
  totalSubcategories: number;
  totalItems: number;
  totalServices: number;
}

export interface DivisionGroup {
  id: string;
  label: string;
}

export interface CorporateItem {
  number: string;
  slug: string;
  title: string;
  url: string;
  image: string;
  summary: string;
  whatItIs: string;
  governanceScope: string[];
  relevanceList: string[];
}

export interface CorporateCategory {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  url: string;
  image: string;
  summary: string;
  intro: string;
  disclaimer: string;
  items: CorporateItem[];
  totalItems: number;
}

export interface DocumentRenderOptions {
  title: string;
  description: string;
  canonicalPath: string;
  activePath: string;
  bodyHtml: string;
  includeIntro?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown> | null> | null;
  keywords?: string;
  ogImage?: string;
  noindex?: boolean;
}

export interface SitemapEntry {
  path: string;
  image: string;
  title: string;
  priority: string;
  changefreq: string;
}
