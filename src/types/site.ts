export type CourseCategory =
  | "Healthcare & Community"
  | "Skilled Trades & HVAC"
  | "Early Childhood Education";

export interface ScheduleOption {
  label: string;
  timing: string;
  details: string[];
}

export interface CurriculumItem {
  title: string;
  detail: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  location: string;
  duration: string;
  durationWeeks: number;
  hoursBreakdown: string;
  deliveryMode: string;
  credentialBadge: string;
  tuitionNote: string;
  additionalExpenses?: string[];
  overview: string;
  highlights: string[];
  scheduleOptions: ScheduleOption[];
  curriculum: CurriculumItem[];
  eligibility: string[];
  ineligible?: string[];
  documentsRequired: string[];
  placementDocuments?: string[];
  placementDeadline?: string;
  assessmentRules: string[];
  careerOpportunities: string[];
  imageUrl: string;
  imagePosition?: string;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Programs" | "Eligibility & Permits" | "Placements & Exams" | "Consultations";
  sortOrder: number;
}

export interface GoogleReview {
  id: string;
  reviewerName: string;
  reviewerMeta: string;
  rating: number;
  relativeTime: string;
  quote: string;
}

export interface GoogleProfileSummary {
  businessName: string;
  categoryLabel: string;
  locatedIn: string;
  rating: number;
  totalReviews: number;
  shareUrl: string;
  mapsUrl: string;
}

export interface BlogLink {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: BlogLink[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  imageUrl: string;
  imagePosition?: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  excerpt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedCourseSlugs: string[];
  backlinks: BlogLink[];
}

export interface WebsiteBanner {
  id: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  officeAddress: string;
  locatedIn: string;
  officeHours: string;
  weeklyHours: { day: string; hours: string }[];
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    tiktok: string;
  };
  seoDefaults: {
    title: string;
    description: string;
  };
}

export type LeadType = "consultation" | "enquiry" | "application" | "brochure";

export interface LeadRecord {
  id: string;
  type: LeadType;
  fullName: string;
  email: string;
  phone: string;
  educationLevel?: string;
  statusInCountry?: string;
  currentLocation?: string;
  province?: string;
  city?: string;
  interestedProgram?: string;
  preferredIntake?: string;
  preferredSlot?: string;
  message?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage?: string;
  createdAt: string;
}

export interface SiteData {
  siteConfig: SiteConfig;
  googleProfile: GoogleProfileSummary;
  googleReviews: GoogleReview[];
  announcementBanner: WebsiteBanner;
  courses: Course[];
  faqs: FAQItem[];
  articles: BlogArticle[];
}
