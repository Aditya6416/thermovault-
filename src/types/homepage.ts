export type UserRole = "super_admin" | "editor" | "viewer";

export interface HeroSectionConfig {
  enabled: boolean;
  badgeText: string;
  headline: string;
  highlightedText: string;
  subHeading: string;
  description: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  backgroundImage: string;
  heroVideo?: string;
  experienceCounter: string;
  projectsCounter: string;
  clientsCounter: string;
  ctaVisibility: boolean;
  trustedRibbonTitle: string;
  trustedTags: string[];
}

export interface AboutFeatureItem {
  id: string;
  title: string;
  desc: string;
}

export interface AboutSectionConfig {
  enabled: boolean;
  title: string;
  subtitle: string;
  highlightedTitle: string;
  description: string;
  image: string;
  achievements: string[];
  mission: string;
  vision: string;
  values: string;
  statistics: { label: string; value: string }[];
  readMoreButtonText: string;
  readMoreButtonUrl: string;
}

export interface UspCard {
  id: string;
  title: string;
  desc: string;
  icon: string;
  displayOrder: number;
  visibility: boolean;
}

export interface WhyChooseUsSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  usps: UspCard[];
  stats: { val: string; label: string }[];
}

export interface ServicePreviewItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  image: string;
  isFeatured: boolean;
  displayOrder: number;
  buttonText: string;
  buttonUrl: string;
}

export interface ServicesPreviewSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  viewAllButtonText: string;
  viewAllButtonUrl: string;
  services: ServicePreviewItem[];
}

export interface ProcessStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  image?: string;
  order: number;
}

export interface ProcessSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  steps: ProcessStep[];
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  order: number;
  visibility: boolean;
}

export interface IndustriesSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  industries: IndustryItem[];
}

export interface CounterCard {
  id: string;
  val: string;
  label: string;
  animated: boolean;
}

export interface StatisticsSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  animatedToggle: boolean;
  counters: CounterCard[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  designation: string;
  review: string;
  rating: number;
  photo: string;
  videoUrl?: string;
  featured: boolean;
  status: "published" | "draft";
}

export interface TestimonialsSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  testimonials: TestimonialItem[];
}

export interface ClientLogoItem {
  id: string;
  name: string;
  logo: string;
  websiteUrl: string;
  displayOrder: number;
  visibility: boolean;
}

export interface ClientsLogoSliderConfig {
  enabled: boolean;
  heading: string;
  clients: ClientLogoItem[];
}

export interface CertificationItem {
  id: string;
  name: string;
  description: string;
  certificateImage: string;
  issueDate: string;
  expiryDate?: string;
  visibility: boolean;
}

export interface CertificationsSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  certifications: CertificationItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
  altText: string;
  caption: string;
  featured: boolean;
  order: number;
}

export interface GallerySectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface FaqPreviewSectionConfig {
  enabled: boolean;
  heading: string;
  subtitle: string;
  maxFaqs: number;
  viewAllButtonText: string;
  viewAllButtonUrl: string;
  selectedFaqIds: string[];
}

export interface CtaSectionConfig {
  enabled: boolean;
  heading: string;
  description: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  backgroundImage: string;
  backgroundColor: string;
}

export interface QuickLink {
  label: string;
  url: string;
}

export interface FooterPreviewConfig {
  companyDescription: string;
  quickLinks: QuickLink[];
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: { platform: string; url: string }[];
  copyright: string;
}

export interface GlobalSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  borderRadius: string;
  buttonStyle: "rounded" | "pill" | "square";
  containerWidth: "max-w-6xl" | "max-w-7xl" | "max-w-full";
  animationToggle: boolean;
  darkModeToggle: boolean;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  openGraphImage: string;
  twitterCard: string;
  schemaJsonLd: string;
  googleVerification?: string;
  bingVerification?: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  fileType: "image" | "video" | "pdf";
  fileSize: string;
  altText: string;
  folder?: string;
  createdAt: string;
}

export interface HomepageRevision {
  revisionId: string;
  updatedAt: string;
  updatedBy: string;
  snapshot: HomepageConfig;
}

export interface HomepageConfig {
  sectionOrder: string[];
  hero: HeroSectionConfig;
  about: AboutSectionConfig;
  whyChooseUs: WhyChooseUsSectionConfig;
  servicesPreview: ServicesPreviewSectionConfig;
  processSection: ProcessSectionConfig;
  industriesWeServe: IndustriesSectionConfig;
  statisticsSection: StatisticsSectionConfig;
  testimonials: TestimonialsSectionConfig;
  clientsLogoSlider: ClientsLogoSliderConfig;
  certifications: CertificationsSectionConfig;
  gallery: GallerySectionConfig;
  faqPreview: FaqPreviewSectionConfig;
  ctaSection: CtaSectionConfig;
  footerPreview: FooterPreviewConfig;
  globalSettings: GlobalSettings;
  seoSettings: SeoSettings;
  revisions?: HomepageRevision[];
}
